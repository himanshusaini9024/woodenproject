import { useMediaQuery } from '@react-hook/media-query';

const useIsMobile = (): boolean => {
  const isMobile = useMediaQuery('only screen and (max-width: 1030px)');
  return isMobile;
};

export default useIsMobile;
