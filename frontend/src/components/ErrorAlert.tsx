
import React from 'react';
import styles from './ErrorAlert.module.css';

interface ErrorAlertProps {
  message: string;
}

export const ErrorAlert: React.FC<ErrorAlertProps> = ({ message }) => (
  <div className={styles['error-alert']} role="alert">
    {message}
  </div>
);
export default ErrorAlert;
