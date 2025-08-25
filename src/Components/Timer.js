import React, { useState, useEffect } from "react";

const Timer = ({ timeLeft, onTimeout }) => {
  useEffect(() => {
    if (timeLeft === 0) {
      onTimeout();
      return;
    }
    const timer = setInterval(() => {
      onTimeout(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, onTimeout]);

  return (
    <div className="text-xl font-semibold mb-2">
      Time Left: {timeLeft} sec
    </div>
  );
};

export default Timer;
