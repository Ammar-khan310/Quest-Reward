let task = JSON.parse(localStorage.getItem("task")) || [];
let reward = JSON.parse(localStorage.getItem("reward")) || [];
let user = JSON.parse(localStorage.getItem("user")) || {
  totalCoins: 0,
  taskCount: 0,
};

function savetask() {
  localStorage.setItem("task", JSON.stringify(task));
  localStorage.setItem("reward", JSON.stringify(reward));
  localStorage.setItem("user", JSON.stringify(user));
}

const content = document.querySelector("#content");

// let task = [];
// const reward = [];

// const user = [
//   {
//     totalCoins: 0,
//     taskCount: 0,
//   },
// ];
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
document.addEventListener("click", function (a) {
  console.log(a);
  switch (a.target.id) {
    case "view":
      if (task.length === 0) {
        content.innerHTML = "<div class = 'box'> no quest to complete</div> ";
      } else {
        // savetask();

        content.innerHTML = "";
        task.forEach((item, index) => {
          const questReward = reward.find((r) => r.id === item.rewardId);
          content.innerHTML += `
          <div class = 'box'>
            <h1> Quest# ${index + 1}</h1>
            <h3> Quest Title: ${item.name}</h3><br>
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
      savetask();
      break;

    case "complete":
      if (task.length === 0) {
        alert("No quest to complete.");
        break;
      }

      // let uncompleteTask = task.filter((item) => item.isCompleted === false);
      // if (uncompleteTask) {
      //   uncompleteTask.forEach((item, index) => {
      //     content.innerHTML += `
      //       <h3> ${index + 1}</h3>
      //      <p> ${item.name} </p>
      //       <p>${item.isCompleted ? "Completed" : "Not completed"}</p>`;
      //   });
      // }

      // const questChoice = Number(
      //   readline.question("Enter Quest Number To Complete:"),
      // );
      const questChoice = Number(prompt("Enter quest number:"));

      if (isNaN(questChoice) || questChoice <= 0 || questChoice > task.length) {
        alert("Invalid quest Number, please enter a valid quest number");
        break;
      }

      const selectTask = task[questChoice - 1];

      if (selectTask.isCompleted) {
        alert("Quest already completed");
        break;
      }
      selectTask.isCompleted = true;

      const detectedReward = reward.find(
        (item) => item.id === selectTask.rewardId,
      );

      if (detectedReward) {
        user.totalCoins += detectedReward.coins;
        user.taskCount++;
        detectedReward.isClaimed = true;
      }

      savetask();
      alert("Quest completed");
      break;

    case "shop":
      content.innerHTML = `
                <div class="box">
                  <h2>Total Coins : ${user.totalCoins}</h2>
                </div>`;
      reward.forEach((item) => {
        content.innerHTML += `
                <div class="box">
                 <h3> Reward ID : ${item.id} </h3><br>
                 <p> Coins : ${item.coins}</p>
                 <p >Status : ${item.isClaimed ? "Claimed" : "Unclaimed"}</p>
                </div>
              `;
      });
      break;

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
