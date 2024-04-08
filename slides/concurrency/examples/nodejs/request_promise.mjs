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

function main() {
  request("https://example.com").then((result) => {
    console.log(result);
  });

  request("https://new.cs.unca.edu").then((result) => {
    console.log(result);
  });

  console.log("waiting...");
}

main();
