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
  let resultA = await request("https://example.com");
  console.log(resultA);

  let resultB = await request("https://new.cs.unca.edu");
  console.log(resultB);

  console.log("wait...what happened?");
}

await main();
