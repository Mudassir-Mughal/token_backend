const crypto = require("crypto");

function GenerateToken04(appId, userId, secret, effectiveTimeInSeconds, payload) {
  if (!appId || !userId || !secret || !effectiveTimeInSeconds) {
    throw new Error("Invalid arguments for token generation");
  }

  const createTime = Math.floor(Date.now() / 1000);
  const random = Math.floor(Math.random() * 100000);
  const expire = createTime + effectiveTimeInSeconds;

  const tokenPayload = {
    app_id: appId,
    user_id: userId,
    nonce: random,
    ctime: createTime,
    expire: expire,
    payload: payload || ""
  };

  const stringToSign = `${appId}${userId}${secret}${random}${createTime}${expire}${payload || ""}`;
  const signature = crypto.createHmac("sha256", secret).update(stringToSign).digest("hex");

  tokenPayload["sig"] = signature;

  return Buffer.from(JSON.stringify(tokenPayload)).toString("base64");
}

module.exports = { GenerateToken04 };
