import { buildAccessLogChain } from "./chain/chains/AccessLogChain";
import { buildTransactionChain } from "./chain/chains/TransactionChain";
import { buildSystemErrorChain } from "./chain/chains/SystemErrorChain";
import { ProcessingMediator } from "./mediator/ProcessingMediator";
import { AccessLogWriter } from "./mediator/writers/AccessLogWriter";
import { TransactionWriter } from "./mediator/writers/TransactionWriter";
import { ErrorLogWriter } from "./mediator/writers/ErrorLogWriter";
import { RejectedWriter } from "./mediator/writers/RejectedWriter";
import { DataRecord } from "./models/DataRecord";
import {readFile} from "./utils/fsUtil";

const handlerMap = {
  access_log: buildAccessLogChain(),
  transaction: buildTransactionChain(),
  system_error: buildSystemErrorChain(),
};

async function main(): Promise<void> {
  const records: DataRecord[] = JSON.parse(
    await readFile("src/data/records.json")
  );

  if (!Array.isArray(records)) {
    throw new Error("Expected an array of records");
  }

  const mediator = new ProcessingMediator(
    new AccessLogWriter(),
    new TransactionWriter(),
    new ErrorLogWriter(),
    new RejectedWriter()
  );

  let successCount = 0;
  let rejectedCount = 0;

  for (const record of records) {
    try {
      const handler = handlerMap[record.type];
      const processed = handler.handle(record);

      mediator.onSuccess(processed);
      successCount++;
    } catch (error) {
      mediator.onRejected(
        record,
        error instanceof Error ? error.message : String(error)
      );

      rejectedCount++;
    }
  }

  await mediator.finalize();

  console.info(`[INFO] Завантажено записів: ${records.length}`);
  console.info(`[INFO] Успішно оброблено: ${successCount}`);
  console.warn(`[WARN] Відхилено з помилками: ${rejectedCount}`);
  console.info("[INFO] Звіт збережено у директорії src/output/");
}

main().catch(error => {
  console.error(
    "[ERROR]",
    error instanceof Error ? error.message : String(error)
  );

  process.exitCode = 1;
});
