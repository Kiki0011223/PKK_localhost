import type { CapacitorConfig } from '@capacitor/cli';
import { File } from '@awesome-cordova-plugins/file/ngx';

const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'PKK',
  webDir: 'www',
  plugins: {
    StatusBar: {
      overlaysWebView: false,
      style: "DARK",
      backgroundColor: "#0094E3",
    },
  },
};

export default config;
