/**
 * Create a register function that accepts:
 * username,
 * email,
 * password,
 * subscriptionStatus,
 * discordId,
 * lessonsCompleted
 * 
 * Inside your register function:
 * 1. Create a user object
 * 2. Push this user object onto the "users" array
 */

function register(user) {
  users.push(user);
}

register({
  username: "zen",
  email: "zen@frontendsimplified.com",
  password: "zen123",
  subscriptionStatus: "VIP",
  discordId: "Zen#0001",
  lessonsCompleted: [0, 1]
});

console.log(users);




