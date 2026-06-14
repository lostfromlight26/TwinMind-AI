type HealthScoreCardProps = {
  score: number;
};

export default function HealthScoreCard({
  score,
}: HealthScoreCardProps) {
  let color = "text-red-600";

  if (score >= 80) {
    color = "text-green-600";
  } else if (score >= 60) {
    color = "text-yellow-500";
  }

  return (
    <div className="bg-white/10 backdrop-blur-xl border border-cyan-400/20 text-white p-6 rounded-2xl shadow">
      <h2 className="text-lg font-semibold mb-2">
        Academic Health Score
      </h2>

      <p className={`text-4xl font-bold ${color}`}>
        {score}
      </p>

      <p className="text-gray-500 mt-2">
        Overall Academic Performance
      </p>
    </div>
  );
}