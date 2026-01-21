import { Command } from "@commander-js/extra-typings";
import openReadStream from "./utils/openReadStream.ts";
import slurpReadStream from "./utils/slurpReadStream.ts";

const program = new Command();

program
  .command("translate", "")
  .option("--from <source_code>", "source language tag")
  .requiredOption("--into <target_code>", "target language tag")
  .argument("[file]")
  .action(async (file, options) => {
    const { default: fillTemplate } = await import("./templates/translate.ts");
    const stream = openReadStream(file ?? "-");
    const text = (await slurpReadStream(stream)).toString("utf-8");
    const output = fillTemplate({
      source_code: options.from,
      target_code: options.into,
      text,
    });
    if (!process.stdout.write(output)) {
      await new Promise((resolve) => process.stdout.once("drain", resolve));
    }
  });

program.parse();
