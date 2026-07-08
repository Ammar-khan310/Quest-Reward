const readline = require("readline-sync");

let task = [];
const reward = [];

const user = [
  {
    totalCoins: 0,
    taskCount: 0,
  },
];

async function quests() {
  while (true) {
    console.log("******* Main Menu ******* ");
    console.log("1.Show Quests");
    console.log("2.Add Quests");
    console.log("3.Complete Quests ");
    console.log("4.Reward Shop");
    console.log("5.Exit ");

    const key = readline.question("Enter your choice:");

    switch (Number(key)) {
      case 1:
        if (task.length === 0) {
          console.log("No quest to complete");
        } else {
          task.forEach((item, index) => {
            const questReward = reward.find((r) => r.id === item.rewardId);

            console.log(
              `${item.name}, Reward ${questReward ? questReward.coins : 0}  Coins, ${item.isCompleted ? "completed" : "not completed"}`,
            );
          });
        }

        break;
      case 2:
        const quest = readline.question("Add new quest:");
        const coins = readline.question("Reward coins:");
        if (isNaN(coins) || coins <= 0) {
          console.log("Please enter a valid coins");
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

          console.log("Quest added successfully.");
        }

        break;
      case 3:
        if (task.length === 0) {
          console.log("No quest to complete.");
        }

        let uncompleteTask = task.filter((item) => item.isCompleted === false);
        if (uncompleteTask) {
          uncompleteTask.forEach((item, index) => {
            console.log(
              ` ${index + 1}) ${item.name}  ${item.isCompleted ? "Completed" : "Not completed"}`,
            );
          });
        }

        const questChoice = Number(
          readline.question("Enter Quest Number To Complete:"),
        );
        if (
          isNaN(questChoice) ||
          questChoice < 0 ||
          questChoice > task.length
        ) {
          console.log(
            "Invalid quest Number, please enter a valid quest number",
          );
        }

        const selectTask = task[questChoice - 1];

        if (selectTask.isCompleted) {
          console.log("Quest already completed");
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
        console.log("Quest completed");
        break;
      case 4:
        console.log(`Total coins: ${user[0].totalCoins}`);
        reward.forEach((item) => {
          console.log(
            `Reward Id ${item.id} , ${item.coins} coins , ${item.isClaimed ? "claimed" : "Unclaimed"}`,
          );
        });
        break;
      case 5:
        console.log("Program Exited");
        return;

      default:
        console.log("please choose a valid option");
        break;
    }
  }
}

quests();
