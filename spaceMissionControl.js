// Task 1: Declare The Task Array and The Interval ID
// TODO: Begin by declaring an array to hold your one-time tasks (`oneTimeTasks`) and variables for any interval IDs you'll need for continuous tasks (`monitoringTaskId`).
let oneTimeTasks = []; // Stores one-time tasks to schedule
let monitoringTaskId = null; // Stores ID for continuous monitoring interval


// Task 2: Add One-Time Task Function
function addOneTimeTask (func, delay)
{
	// TODO: Write a function named `addOneTimeTask` that accepts a function (`func`) and a delay (`delay`) as parameters. This function should add an object containing both parameters into the `oneTimeTasks` array.
  // Push a task object into the array
  oneTimeTasks.push({ func, delay });
}

// Task 3: Run One-Time Tasks Function
function runOneTimeTasks ()
{
	// TODO: Create a function named `runOneTimeTasks` that iterates over the `oneTimeTasks` array and uses `setTimeout` to schedule each task according to its delay.
  oneTimeTasks.forEach(task => {
    setTimeout(task.func, task.delay);
  });
}

// Task 4: Start Monitoring Function
function startMonitoring ()
{
	// TODO: Write a function named `startMonitoring` that uses `setInterval` to simulate continuous monitoring. This function should print a message every few seconds and store the interval ID in `monitoringTaskId`.
  monitoringTaskId = setInterval(() => {
    console.log("Monitoring systems... All readings normal.");
  }, 2000); // Runs every 2 seconds
}

// Task 5: Stop Monitoring Function
function stopMonitoring ()
{
	// TODO: Implement a function named `stopMonitoring` that stops the continuous monitoring by using `clearInterval` on `monitoringTaskId`.
  clearInterval(monitoringTaskId);
  console.log("Monitoring stopped.");
}

// Task 6: Start Countdown Function
function startCountdown (duration)
{
	// TODO: Create a function named `startCountdown` that takes a duration parameter. Use `setInterval` to decrease the countdown every second and print the remaining time. Use `clearInterval` to stop the countdown when it reaches zero, printing a "Liftoff!" message.
  console.log(`Starting countdown from ${duration} seconds...`);
  let timeLeft = duration;

  let countdownId = setInterval(() => {
    console.log(timeLeft);
    timeLeft--;

    if (timeLeft < 0) {
      clearInterval(countdownId);
      console.log("🚀 Liftoff!");
    }
  }, 1000);
}

// Task 7: Schedule Pre-Launch Activities and Launch
function scheduleMission ()
{
	// TODO: Use the functions you've created to schedule the pre-launch system check, start and stop monitoring, and execute the countdown. Make sure to adjust the delays appropriately to simulate a real mission timeline.
  // Add one-time tasks
  addOneTimeTask(() => console.log("Running pre-launch system check... ✅"), 1000);
  addOneTimeTask(() => startMonitoring(), 2000);
  addOneTimeTask(() => stopMonitoring(), 10000);
  addOneTimeTask(() => startCountdown(10), 11000);

  // Run the scheduled tasks
  runOneTimeTasks();
}

scheduleMission(); // Starts the mission.
