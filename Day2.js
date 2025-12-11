const radheRadheBBUsers = [
  {
    id: 1,
    code: "RR",
    name: "balaram balaram",
    product: ["vegetables", "juice", "sweets"],
  },
  {
    id: 2,
    code: "RR",
    name: "radhika radhika",
    product: ["dairy", "snacks", "fastfood"],
  },
];

const koteshworBBUsers = [
  {
    id: 3,
    code: "KOT",
    name: "gopal gopal",
    product: ["milk", "Choclates", "KFC"],
  },
  {
    id: 4,
    code: "KOT",
    name: "krishna krishna",
    product: ["bread", "cookies", "fruits"],
  },
];
// console.log(koteshworBBUsers); 
const abc = () => {
  const allUsers = [...radheRadheBBUsers, ...koteshworBBUsers];
  const result = allUsers.filter((user) => user.name === "krishna krishna").map((user) => {
    if (user.name === "krishna krishna") {
      return user.product
    }
  })
  return result
};
// console.log(abc());
const findEvenUsersFromKOT = () => {
  const allUsers = [...radheRadheBBUsers, ...koteshworBBUsers]
  const result = allUsers.filter((user) => user.id % 2 == 0 && user.code == "KOT").map((user) => user.product)
  return result.flat()
}
console.log(findEvenUsersFromKOT());