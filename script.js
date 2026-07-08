const content = document.querySelector("#content");

let task = [];
const reward = [];

const user = [
  {
    totalCoins: 0,
    taskCount: 0,
  },
];
// view.addEventListener("click", showQuests);

// more.addEventListener("click", addQuest);

// complete.addEventListener("click", completeQuest);

// shop.addEventListener("click", rewardShop);

// exit.addEventListener("click", exitProgram);
// async function quests() {
// while (true) {
// console.log("******* Main Menu ******* ");
// console.log("1.Show Quests");
// console.log("2.Add Quests");
// console.log("3.Complete Quests ");
// console.log("4.Reward Shop");
// console.log("5.Exit ");

// const key = readline.question("Enter your choice:");
document.addEventListener("click", function (e) {
  switch (e.target.id) {
    case "view":
      if (task.length === 0) {
        content.innerHTML = "<div class = 'box'> no quest to complete</div> ";
      } else {
        content.innerHTML = "";
        task.forEach((item, index) => {
          const questReward = reward.find((r) => r.id === item.rewardId);
          content.innerHTML += `
          <div class = 'box' id="${item.id}">
            <h1> Quest# ${index + 1}</h1>
            <h3>${item.name}</h3>
            <p>Reward:${questReward ? questReward.coins : 0} coins.</p>
            <p>Status: ${item.isCompleted ? "Completed " : "Not Completed "}</p>
          </div>
          `;
        });
      }

      break;
    case "more":
      // const quest = readline.question("Add new quest:");
      // const coins = readline.question("Reward coins:");
      const quest = prompt("Enter quest name:");
      if (!quest) {
        break;
      }
      const coins = Number(prompt("Enter reward coins:"));
      if (isNaN(coins) || coins <= 0) {
        alert("Please enter valid coins");
      } else {
        const rewardId = reward.length + 1;

        reward.push({
          id: rewardId,
          coins: coins,
          isClaimed: false,
        });

        task.push({
          name: quest,
          isCompleted: false,
          rewardId: rewardId,
        });

        alert("Quest added successfully.");
      }
      break;
    case "complete":
      if (task.length === 0) {
        alert("No quest to complete.");
      }

      let uncompleteTask = task.filter((item) => item.isCompleted === false);
      if (uncompleteTask) {
        uncompleteTask.forEach((item, index) => {
          content.innerHTML += `
            <h3> ${index + 1}</h3> 
           <p> ${item.name} </p>
            <p>${item.isCompleted ? "Completed" : "Not completed"}</p>`;
        });
      }

      // const questChoice = Number(
      //   readline.question("Enter Quest Number To Complete:"),
      // );
      const questChoice = Number(prompt("Enter quest number:"));

      if (isNaN(questChoice) || questChoice < 0 || questChoice > task.length) {
        alert("Invalid quest Number, please enter a valid quest number");
        break;
      }

      const selectTask = task[questChoice - 1];

      if (selectTask.isCompleted) {
        alert("Quest already completed");
      }
      selectTask.isCompleted = true;

      const detectedReward = reward.find(
        (item) => item.id === selectTask.rewardId,
      );

      if (detectedReward) {
        user[0].totalCoins += detectedReward.coins;
        user[0].taskCount++;
        detectedReward.isClaimed = true;
      }

      alert("Quest completed");
      break;
    case "shop":
      content.innerHTML = `
                <div class="box">
                  <h2>Total Coins : ${user[0].totalCoins}</h2>
                </div>`;
      reward.forEach((item) => {
        ontent.innerHTML += `
                <div class="box">
                  Reward ID : ${item.id}<br>
                  Coins : ${item.coins}<br>
                  Status : ${item.isClaimed ? "Claimed" : "Unclaimed"}
                </div>
              `;
      });
    case "exit":
      content.innerHTML = `
                <div class="box">
                  <h2>Program Exited</h2>
                </div>
              `;
      break;

    default:
      break;
  }
});
// }
// }
