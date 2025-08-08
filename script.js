
// Replace with your own Covalent API Key
const API_KEY = "cqt_rQYkGgFvK3CcfjKw9K4gGBQmxyRK";

async function getScore() {
  const wallet = document.getElementById("walletInput").value.trim();
  const resultDiv = document.getElementById("result");

  if (!wallet.startsWith("0x") || wallet.length !== 42) {
    resultDiv.innerHTML = "⚠️ Invalid Ethereum address.";
    return;
  }

  resultDiv.innerHTML = "⏳ Fetching data...";

  try {
    const url = `https://api.covalenthq.com/v1/eth-mainnet/address/${wallet}/balances_v2/?key=${API_KEY}`;
    const res = await fetch(url);
    const data = await res.json();

    if (!data.data) {
      resultDiv.innerHTML = "❌ Error fetching data.";
      return;
    }

    const items = data.data.items;
    const tokenCount = items.length;
    const nftCount = items.filter(item => item.type === 'nft').length;

    // Simulate wallet age + gas spent scoring (not accurate yet)
    const walletAgeScore = 15; 
    const gasScore = 10;

    // Scoring logic
    const score = Math.min(100,
      (tokenCount > 5 ? 10 : tokenCount * 2) +
      (nftCount > 2 ? 10 : nftCount * 5) +
      walletAgeScore + gasScore
    );

    let badge = "🔰 Newbie";
    if (score > 70) badge = "🌟 Pro";
    else if (score > 40) badge = "🛡️ Regular";

    resultDiv.innerHTML = `
      ✅ Wallet Score: <strong>${score}/100</strong><br>
      🏅 Badge: <strong>${badge}</strong>
    `;

  } catch (err) {
    resultDiv.innerHTML = "❌ Error connecting to Covalent API.";
  }
}
