import { RootState } from '@/store';
import { hideFilter } from '@/store/features/mobileFilterSlice';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

type PopStateOptions = {
  active: boolean;
  onClose: () => void;
};
type UsePopStateModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export const usePopStateHandler = ({ active, onClose }: PopStateOptions) => {
  const router = useRouter();

  useEffect(() => {
    const handlePopState = () => {
      if (active) {
        onClose();
        router.replace(router.asPath, undefined, { shallow: true });
      }
    };

    if (active) {
      window.history.pushState({ modalOpen: true }, '');
      window.addEventListener('popstate', handlePopState);
    }

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [active, onClose, router]);
};

export const usePopStateHandlerforForms = ({
  active,
  onClose,
}: PopStateOptions) => {
  useEffect(() => {
    const handlePopState = () => {
      if (active) {
        onClose();
      }
    };

    if (active) {
      window.history.pushState({ modalOpen: true }, '');
      window.addEventListener('popstate', handlePopState);
    }

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [active, onClose]);
};

export const useMobileFilterPopState = () => {
  const dispatch = useDispatch();
  const { visible } = useSelector((state: RootState) => state.mobileFilter);

  usePopStateHandler({
    active: visible,
    onClose: () => dispatch(hideFilter()),
  });
};

export const usePopStateModal = ({
  isOpen,
  onClose,
}: UsePopStateModalProps) => {
  usePopStateHandler({ active: isOpen, onClose });
};
