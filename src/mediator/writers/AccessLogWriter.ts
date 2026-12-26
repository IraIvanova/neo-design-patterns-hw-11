import { AccessLogRecord } from "../../models/DataRecord";
import {writeFile} from "../../utils/fsUtil";

export class AccessLogWriter {
  private records: AccessLogRecord[] = [];

  write(record: AccessLogRecord) {
    this.records.push(record);
  }

  async finalize() {
    await writeFile(
      "access_logs.json",
      JSON.stringify(this.records, null, 2)
    );
  }
}
