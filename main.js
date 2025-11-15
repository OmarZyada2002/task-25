let phones = ["Phone 1", "Phone 2", "Phone 3"];
let prices = [400, 600, 800];

let showphones = () => {
  console.clear();
  phones.forEach((e, index) => {
    console.log(
      `${index + 1}- Phone name is : ${e} & It's price is : ${prices[index]}`
    );
  });
};

let addNewPhone = () => {
  let addPhone = prompt("Enter Phone Name");
  let addPhonePrice = +prompt("Enter Phone Price");
  phones.push(addPhone);
  prices.push(addPhonePrice);
  showphones();
};

let removePhone = () => {
  let phoneIndex = +prompt("Enter your phone index you want to Remove");
  phones.splice(phoneIndex - 1, 1);
  prices.splice(phoneIndex - 1, 1);
  showphones();
};

let updatePhone = () => {
  let phoneIndex = +prompt("Enter your number of Phone you want to update");
  let updatedPhoneName = prompt("Enter the new Phone name updated");
  let updatedPhonePrice = +prompt("Enter the new Phone Price updated");

  phones.splice(phoneIndex - 1, 1, updatedPhoneName);
  prices.splice(phoneIndex - 1, 1, updatedPhonePrice);

  showphones();
};
