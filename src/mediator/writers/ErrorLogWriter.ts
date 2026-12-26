import { SystemErrorRecord } from "../../models/DataRecord";
import { writeFile } from "../../utils/fsUtil";

export class ErrorLogWriter {
  private lines: string[] = [];

  write(record: SystemErrorRecord) {
    this.lines.push(JSON.stringify(record));
  }

  async finalize() {
    await writeFile("errors.jsonl", this.lines.join("\n"));
  }
}
