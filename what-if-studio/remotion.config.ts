import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('png');
Config.setOverwriteOutput(true);
Config.setBrowserExecutable('/opt/pw-browsers/chromium');
Config.setEntryPoint('src/index.ts');
