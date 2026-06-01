import { useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { setHeaderVisible } from '../redux/slices/uiSlice';

export function useScrollHeader() {
  const dispatch = useDispatch();
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 80) {
        dispatch(setHeaderVisible(true));
      } else if (y > lastY.current) {
        dispatch(setHeaderVisible(false));
      } else {
        dispatch(setHeaderVisible(true));
      }
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [dispatch]);
}
