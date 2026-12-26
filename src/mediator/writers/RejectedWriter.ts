import { DataRecord } from "../../models/DataRecord";
import { writeFile } from "../../utils/fsUtil";

export class RejectedWriter {
  private lines: string[] = [];

  write(record: DataRecord, error: string) {
    this.lines.push(JSON.stringify({ record, error }));
  }

  async finalize() {
    await writeFile("rejected.jsonl", this.lines.join("\n"));
  }
}
