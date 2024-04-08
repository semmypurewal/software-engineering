import https from "https";

function request(url, callback) {
  let response = "";

  https.get(url, (res) => {
    res.on("data", (data) => {
      response += data;
    });

    res.on("end", () => {
      callback(null, response);
    });

    res.on("error", (error) => {
      callback(error);
    });
  });
}

function main() {
  console.log("hello world");
  request("https://new.cs.unca.edu", (err, response) => {
    if (err) {
      throw err;
    }

    console.log(response);
  });

  request("https://www.example.com", (err, response) => {
    if (err) {
      throw err;
    }

    console.log(response);
  });

  console.log("while waiting for those responses, hello world!");
}

main();
