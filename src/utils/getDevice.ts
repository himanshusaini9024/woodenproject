import { isMobile, isTablet, isIOS, isAndroid } from 'react-device-detect';

const DeviceModel = () => {
  let deviceModel = '';

  if (isMobile) {
    if (isIOS) {
      deviceModel = 'iPhone or iPad (iOS)';
    } else if (isAndroid) {
      deviceModel = 'Android Phone or Tablet';
    } else {
      deviceModel = 'Mobile Device';
    }
  } else if (isTablet) {
    deviceModel = 'Tablet';
  } else {
    deviceModel = 'Desktop';
  }

  return deviceModel;
};

export default DeviceModel;
