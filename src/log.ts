import { LogLevel } from "./types";
import { performance } from 'perf_hooks';

const currentLogLevel = LogLevel.Dev;
let t1 = performance.now();
let t2 = performance.now();
const startT = t1;

export interface ILogger {
  d: (...texts: any[]) => void;
  arrd: (title: string, texts: any[], f?:(e:any)=>string) => void;
  dend: (...texts: any[]) => void;
  war: (...texts: any[]) => void;
  err: (...texts: any[]) => void;
}

const l = (...args: any) => {
  const message = args.map((arg: any) => {
    if (arg === null || arg === undefined) {
      return String(arg);
    }
    if (typeof arg === 'object') {
      return JSON.stringify(arg);
    }
    return String(arg);
  }).join(' ');

  process.stdout.write(message + '\n');
};

const log: ILogger = {
  d(...texts: any[]) {
    if (currentLogLevel <= LogLevel.Dev) {
      t2 = performance.now();

      const formattedTexts = texts.map(text => {
        if (text !== null && typeof text === 'object' && !Array.isArray(text)) {
          return JSON.stringify(text); //if object, prettyfy
        } else {
          return text;
        }
      });

      l(`${(t2/1000).toFixed(3)} ${((t2 - t1)/1000).toFixed(3)}s [DEV] `, ...formattedTexts);
      t1 = t2;
    }
  },
  arrd(title: string, texts: any[], f?:(e:any)=>string) {
    log.d(title);
    if (currentLogLevel <= LogLevel.Dev) {
      for (let i = 0; i < texts.length; i++) {
        const e = texts[i];
        if(f){
          log.d(f(e));
        }
        else{
          log.d(e);
        }
      }
    }
  },
  dend(...texts: any[]) {
    if (currentLogLevel <= LogLevel.Dev) {
      t2 = performance.now();
      const formattedTexts = texts.map(text => {
        if (text !== null && typeof text === 'object' && !Array.isArray(text)) {
          return JSON.stringify(text); //if object, prettyfy
        } else {
          return text;
        }
      });
      l(`${(t2/1000).toFixed(3)} ${((performance.now() - startT)/1000).toFixed(3)}s [DEV] `, ...formattedTexts);
      t1 = t2;
    }
  },
  war(...texts: any[]){
    if (currentLogLevel <= LogLevel.Warn) {
      t2 = performance.now();
      const formattedTexts = texts.map(text => {
        if (text !== null && typeof text === 'object' && !Array.isArray(text)) {
          return JSON.stringify(text, null, 2); //if object, prettyfy
        } else {
          return text;
        }
      });
  
      console.log(`[WAR] ${((t2 - t1)/1000).toFixed(3)}s -> `, ...formattedTexts);
      t1 = t2;
    }
  },
  err(...texts: any[]){
    if (currentLogLevel <= LogLevel.Error) {
      t2 = performance.now();
      const formattedTexts = texts.map(text => {
        if (text !== null && typeof text === 'object' && !Array.isArray(text)) {
          return JSON.stringify(text, null, 2); //if object, prettyfy
        } else {
          return text;
        }
      });
  
      console.log(`[ERR] ${((t2 - t1)/1000).toFixed(3)}s -> `, ...formattedTexts);
      t1 = t2;
    }
  },
}

export default log;
