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
async function getJohnProfileData() {
  try{
    const JohnProfile = await getJohnProfile();
    console.log(JohnProfile);

  }catch (error){
    console.log(error)
  }
}
getJohnProfileData()