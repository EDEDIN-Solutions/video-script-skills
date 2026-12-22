import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
// 3D scenes use WebGL.
Config.setChromiumOpenGlRenderer("angle");
