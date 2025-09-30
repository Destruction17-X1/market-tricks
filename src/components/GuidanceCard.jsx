export default function GuidanceCard() {
  const tips = [
    { title: 'Understand Risk', body: 'Never invest more than you can afford to lose. Diversify across sectors.' },
    { title: 'Fundamental First', body: 'Check earnings, revenue growth, and balance sheet before long-term decisions.' },
    { title: 'Sentiment & News', body: 'Short-term moves often follow headlines. Confirm with price & volume.' }
  ];

  return (
    <div className="bg-mid-900 p-4 rounded-2xl border border-gray-700">
      <h3 className="font-semibold text-lg mb-3">Beginner Guidance</h3>
      <div className="space-y-3">
        {tips.map((t, i) => (
          <div key={i}>
            <div className="font-medium">{t.title}</div>
            <div className="text-sm text-gray-300">{t.body}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
