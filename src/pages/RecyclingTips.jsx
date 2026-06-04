// src/pages/RecyclingTips.jsx
import React from 'react';

/**
 * Recycling Tips Page
 * Provides practical waste reduction, reuse, and recycling advice
 */
function RecyclingTips() {
  const tips = [
    {
      icon: "fas fa-trash-alt",
      title: "Recycle Right",
      description: "Clean and dry recyclables before binning. Check local guidelines - not all plastics are recyclable."
    },
    {
      icon: "fas fa-apple-alt",
      title: "Compost Food Waste",
      description: "Turn food scraps into nutrient-rich soil instead of sending them to landfill."
    },
    {
      icon: "fas fa-tshirt",
      title: "Repair & Mend",
      description: "Extend product life by repairing clothes, electronics, and furniture instead of replacing."
    },
    {
      icon: "fas fa-shopping-bag",
      title: "Avoid Single-Use",
      description: "Bring reusable bags, bottles, and containers. Say no to plastic straws and cutlery."
    },
    {
      icon: "fas fa-exchange-alt",
      title: "Buy Second-Hand",
      description: "Shop thrift stores and online marketplaces. One person's waste is another's treasure."
    },
    {
      icon: "fas fa-charging-station",
      title: "Proper E-Waste Disposal",
      description: "Recycle electronics at certified centers. They contain valuable materials and toxic substances."
    }
  ];

  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 style={{ color: '#1b5e20' }}>
          <i className="fas fa-recycle"></i> Recycling & Waste Reduction Tips
        </h2>
        <p style={{ color: '#757575', maxWidth: '600px', margin: '0.5rem auto' }}>
          Small changes in daily habits lead to significant environmental impact
        </p>
      </div>

      <div className="tips-grid">
        {tips.map((tip, index) => (
          <div key={index} className="tip-card">
            <div className="tip-icon">
              <i className={tip.icon}></i>
            </div>
            <h3>{tip.title}</h3>
            <p>{tip.description}</p>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '2rem', background: '#e8f5e9', borderRadius: '20px', padding: '1.5rem' }}>
        <h3 style={{ color: '#1b5e20' }}>
          <i className="fas fa-lightbulb"></i> Quick Win
        </h3>
        <p>Reduce your carbon footprint by 25% simply by avoiding fast fashion and choosing quality, durable products!</p>
      </div>
    </div>
  );
}

export default RecyclingTips;
