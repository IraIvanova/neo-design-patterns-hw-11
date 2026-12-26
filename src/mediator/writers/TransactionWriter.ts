import { TransactionRecord } from "../../models/DataRecord";
import {writeFile} from "../../utils/fsUtil";

export class TransactionWriter {
  private lines: string[] = ["timestamp,amount,currency"];

  write(record: TransactionRecord) {
     this.lines.push([record.timestamp, record.amount, record.currency].join(','));
  }

  async finalize() {
    await writeFile(
      "transactions.csv",
      this.lines.join('\n')
    );
  }
}
