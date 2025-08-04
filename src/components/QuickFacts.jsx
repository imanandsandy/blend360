import React from 'react';

const facts = [
  "One donation can save up to three lives",
  "Every two seconds, someone in the world needs blood",
  "Donating blood is safe and only takes about 10-15 minutes",
  "Less than 10% of eligible people donate blood annually",
  "O-negative blood is universal and can be given to anyone in an emergency",
  "Blood cannot be manufactured; it can only come from generous donors",
  "Regular blood donations can help maintain healthy iron levels",
  "Used for surgeries, cancer treatment, and trauma care",
  "You can donate blood every 56 days",
  "Type AB plasma is universal and can be given to any blood type"
];

const QuickFacts = () => {
  return (
    <div className="bg-red-100 py-3 overflow-hidden relative">
      <div className="absolute left-2 top-1/2 transform -translate-y-1/2 text-red-600 font-semibold">
        🩸 Quick Facts:
      </div>
      <div className="marquee whitespace-nowrap pl-32 text-red-700 font-medium">
        {facts.map((fact, index) => (
          <span key={index} className="mx-10 inline-block">
            {fact}
          </span>
        ))}
      </div>
    </div>
  );
};

export default QuickFacts;
