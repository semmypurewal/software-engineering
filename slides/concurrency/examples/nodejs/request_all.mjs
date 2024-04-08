import https from "https";

function request(url) {
  return new Promise((accept, reject) => {
    let response = "";

    https.get(url, (res) => {
      res.on("data", (data) => {
        response += data;
      });

      res.on("end", () => {
        accept(response);
      });

      res.on("error", (error) => {
        reject(error);
      });
    });
  });
}

async function main() {
  let [resultA, resultB] = await Promise.all([
    request("https://example.com"),
    request("https://new.cs.unca.edu"),
  ]);

  console.log(resultA);
  console.log(resultB);

  console.log("parallelism restored!");
}

await main();
