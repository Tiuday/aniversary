export default function handler(req, res) {
  const { score } = req.query;

  let message = "";
  let rewardTitle = "";

  const parsedScore = parseInt(score, 10);

  if (isNaN(parsedScore)) {
    return res.status(400).json({ error: "Invalid score" });
  }

  if (parsedScore >= 20) {
    rewardTitle = "🏆 Ultimate Cheesecake Champion!";
    message = "You caught so many hearts! I can't express how much I love you. You truly are the best thing that ever happened to me. Here is an extra big hug and kiss from your Day! 💕";
  } else if (parsedScore >= 10) {
    rewardTitle = "💖 Amazing Catch!";
    message = "Great job baby! You caught my heart just like you did two months ago. I love you to the moon and back! 🌙✨";
  } else {
    rewardTitle = "🥰 Aww, almost!";
    message = "Try again my Tulip! No matter the score, you already have 100% of my heart forever and always. 💗";
  }

  // Simulate a bit of backend delay for "loading" effect if wanted
  res.status(200).json({
    title: rewardTitle,
    message: message
  });
}
