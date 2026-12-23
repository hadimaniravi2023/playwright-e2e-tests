import fs from "fs";
import { log } from "./loggers.js";

import { parse } from "csv-parse/sync";

/**
 * Reads file and returns string. For JSON, parse it before using
 */

function readFile(filePath: string): any {
  if (!fs.existsSync(filePath)) {
    throw new Error(`No file exists with given name : ${filePath}`);
  }
  log("info", `Reading file : ${filePath}...`);
  let data = fs.readFileSync(filePath, "utf8");
  return data;
}

/**
 * Writes to target file. if target is json, stringify data
 * @param file path full path incl extn of file
 * @param data
 */

function writeFile(filePath: string, data: string) {
  try {
    fs.writeFileSync(filePath, data);
    log("info", `writting file : ${filePath}...`);
  } catch (err) {
    new Error(`Error writting to : ${filePath}, ${err}`);
  }
}

/**
 *
 * @param filepath
 * @returns array of objects
 */

function readCSV(filepath: string): any[] {
  // Read File
  const csvDataStr = fs.readFileSync(filepath, { encoding: "utf-8" });
  //Parse the csv data -> Array of data (install csv-parse)
  const csvDataArr = parse(csvDataStr, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  });
  return csvDataArr;
}

export default { readFile, writeFile, readCSV };
