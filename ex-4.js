// Exercise #4
let getJohnProfile = () => {
  return new Promise(function (resolve) {
    setTimeout(
      () =>
        resolve({
          name: "John",
          age: 20,
          hobbies: ["Coding", "Football"],
        }),
      1000
    );
  });
};
// Start coding here
const getUserProfile = async () => {
  try {
    const displayProfile = await getJohnProfile(); 
    console.log(displayProfile);
  } catch (error) {
    console.log(error)
  }
}

getUserProfile()