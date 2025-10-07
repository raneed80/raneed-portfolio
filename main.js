function sendMail() {
var params = {
name: document.getElementById(" name"). value, 
email: document.getElementById("email").value,
message: document.getElementById("message"). value,
};


const servicelD = "service_jyv3e0t";
const templateID = "template_m9gas6p";
emailjs.send(serviceID, templateID, params).then((res) => {
document.getElementById("name").value = "";
document. getElementById("email"). value = "";
document .getElementById("message"). value = "";
console. log(res);
alert("your message sent successfully");

})
.catch((err) => console.log(err));
}