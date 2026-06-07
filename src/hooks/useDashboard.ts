import { useEffect, useState } from 'react';
import { getDashboard, type Dashboard } from '../services/api';
import { useAuth } from './useAuth';

export function useDashboard(fallback: Dashboard) {
  const { token } = useAuth();
  const [dashboard, setDashboard] = useState(fallback);

  useEffect(() => {
    let isMounted = true;

    if (!token) {
      setDashboard(fallback);
      return;
    }

    getDashboard(token)
      .then(data => {
        if (isMounted) {
          setDashboard(data);
        }
      })
      .catch(() => {
        if (isMounted) {
          setDashboard(fallback);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [fallback, token]);

  return dashboard;
}
