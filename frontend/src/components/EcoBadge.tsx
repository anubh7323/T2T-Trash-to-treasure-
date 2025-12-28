import React from 'react';

interface EcoBadgeProps {
    score: number;
}

const EcoBadge: React.FC<EcoBadgeProps> = ({ score }) => {
    let colorClass = 'bg-gray-100 text-gray-800';

    if (score >= 8) colorClass = 'bg-green-100 text-green-800';
    else if (score >= 5) colorClass = 'bg-yellow-100 text-yellow-800';
    else colorClass = 'bg-orange-100 text-orange-800';

    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass}`} title={`Eco-Score: ${score}/10`}>
            <span className="mr-1">🌱</span> Score: {score}/10
        </span>
    );
};

export default EcoBadge;
