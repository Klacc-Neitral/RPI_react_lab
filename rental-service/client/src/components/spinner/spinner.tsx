import React from 'react';
import './LoadingPage.css';

const LoadingPage: React.FC = () => {
  return (
    <div className="loading-page">
      <div className="spinner" />
      <p>Загрузка предложений...</p>
    </div>
  );
};

export default LoadingPage;