// ---------- LOGIN ----------
function login(){
const username=document.getElementById("loginUser").value;
const password=document.getElementById("loginPass").value;

if(username==="admin" && password==="1234"){
window.location.href="index.html";
}else{
document.getElementById("errorMsg").innerText="Invalid username or password";
}
}

// ---------- LOGOUT ----------
function logout(){
window.location.href="login.html";
}

// ---------- NAVIGATION ----------
function showSection(id){
document.querySelectorAll(".page-section").forEach(sec=>{
sec.classList.add("hidden");
});
document.getElementById(id).classList.remove("hidden");
}

// ---------- OWNER FORM ----------
function showOwnerForm(){
document.getElementById("ownerForm").classList.remove("hidden");
}
function hideOwnerForm(){
document.getElementById("ownerForm").classList.add("hidden");
}

// ---------- SAVE OWNER ----------
async function saveOwner(){

const owner={
name:document.getElementById("ownerName").value,
phone:document.getElementById("ownerPhone").value,
address:document.getElementById("ownerAddress").value,
aadhar:document.getElementById("ownerAadhar").value,
vehicleNo:document.getElementById("ownerVehicleNo").value,
licenseNo:document.getElementById("ownerLicenseNo").value,
status:document.getElementById("ownerStatus").value
};

await fetch("http://localhost:5000/owners",{
method:"POST",
headers:{ "Content-Type":"application/json" },
body:JSON.stringify(owner)
});

alert("Owner saved");

hideOwnerForm();
loadOwners();
}

// ---------- LOAD OWNERS ----------
async function loadOwners(){

const res=await fetch("http://localhost:5000/owners");
const owners=await res.json();

const table=document.getElementById("ownersTable");
if(!table) return;

table.innerHTML=`
<tr>
<th>Name</th>
<th>Phone</th>
<th>Address</th>
<th>Aadhar No</th>
<th>Vehicle No</th>
<th>License No</th>
<th>Status</th>
<th>Actions</th>
</tr>
`;

owners.forEach(o=>{
table.innerHTML+=`
<tr>
<td>${o.name}</td>
<td>${o.phone}</td>
<td>${o.address}</td>
<td>${o.aadhar}</td>
<td>${o.vehicleNo}</td>
<td>${o.licenseNo}</td>
<td>${o.status}</td>
<td>
<button onclick="editOwner('${o._id}')">Edit</button>
<button onclick="deleteOwner('${o._id}')">Delete</button>
</td>
</tr>
`;
});
}


// ---------- VEHICLE FORM ----------
function showVehicleForm(){
document.getElementById("vehicleForm").classList.remove("hidden");
}
function hideVehicleForm(){
document.getElementById("vehicleForm").classList.add("hidden");
}

// ---------- SAVE VEHICLE ----------
async function saveVehicle(){

const docs = [...document.querySelectorAll(".doc:checked")]
.map(d => d.value)
.join(", ");

const vehicle={
model:document.getElementById("vehicleModel").value,
type:document.getElementById("vehicleType").value,
owner:document.getElementById("vehicleOwner").value,
mileage:document.getElementById("vehicleMileage").value,
fuel:document.getElementById("vehicleFuel").value,
price:document.getElementById("vehiclePrice").value,
documents:docs,
status:document.getElementById("vehicleStatus").value
};

await fetch("http://localhost:5000/vehicles",{
method:"POST",
headers:{ "Content-Type":"application/json" },
body:JSON.stringify(vehicle)
});

alert("Vehicle saved");

hideVehicleForm();
loadVehicles();

}
// ---------- POPULATE VEHICLE DROPDOWN ----------
function populateVehicleDropdown(vehicles){

const bookingSelect=document.getElementById("bookingVehicle");
const feedbackSelect=document.getElementById("feedbackVehicle");

if(bookingSelect){
bookingSelect.innerHTML="";
}

if(feedbackSelect){
feedbackSelect.innerHTML="";
}

vehicles.forEach(v=>{

const option=document.createElement("option");
option.value=v.model;
option.text=v.model+" ("+v.type+")";

if(bookingSelect){
bookingSelect.appendChild(option.cloneNode(true));
}

if(feedbackSelect){
feedbackSelect.appendChild(option);
}

});

}

// ---------- LOAD VEHICLES ----------
async function loadVehicles(){

const res = await fetch("http://localhost:5000/vehicles");
const vehicles = await res.json();

populateVehicleDropdown(vehicles);

const table=document.getElementById("vehiclesTable");

table.innerHTML=`
<tr>
<th>Model</th>
<th>Type</th>
<th>Owner</th>
<th>Mileage</th>
<th>Fuel</th>
<th>Price</th>
<th>Documents</th>
<th>Status</th>
<th>Actions</th>
</tr>
`;

vehicles.forEach(v=>{

table.innerHTML+=`
<tr>
<td>${v.model}</td>
<td>${v.type}</td>
<td>${v.owner}</td>
<td>${v.mileage}</td>
<td>${v.fuel}</td>
<td>${v.price}</td>
<td>${v.documents || "-"}</td>
<td>${v.status}</td>
<td>
<button onclick="editVehicle('${v._id}')">Edit</button>
<button onclick="deleteVehicle('${v._id}')">Delete</button>
</td>
</tr>
`;

});

}
// ---------- EDIT VEHICLE ----------
async function editVehicle(id){

const res = await fetch("http://localhost:5000/vehicles");
const vehicles = await res.json();

const vehicle = vehicles.find(v => v._id === id);
if(!vehicle) return;

showVehicleForm();

document.getElementById("vehicleModel").value = vehicle.model;
document.getElementById("vehicleType").value = vehicle.type;
document.getElementById("vehicleOwner").value = vehicle.owner;
document.getElementById("vehicleMileage").value = vehicle.mileage;
document.getElementById("vehicleFuel").value = vehicle.fuel;
document.getElementById("vehiclePrice").value = vehicle.price;
document.getElementById("vehicleStatus").value = vehicle.status;

const btn = document.getElementById("saveVehicleBtn");
btn.innerText = "Update Vehicle";

btn.onclick = async function(){

const updatedVehicle = {
model:document.getElementById("vehicleModel").value,
type:document.getElementById("vehicleType").value,
owner:document.getElementById("vehicleOwner").value,
mileage:document.getElementById("vehicleMileage").value,
fuel:document.getElementById("vehicleFuel").value,
price:document.getElementById("vehiclePrice").value,
status:document.getElementById("vehicleStatus").value
};

await fetch("http://localhost:5000/vehicles/"+id,{
method:"PUT",
headers:{ "Content-Type":"application/json" },
body:JSON.stringify(updatedVehicle)
});

alert("Vehicle updated");

hideVehicleForm();
loadVehicles();

btn.innerText="Save Vehicle";
btn.onclick=saveVehicle;

};


// ---------- BOOKING ----------
function showBookingForm(){
document.getElementById("bookingForm").classList.remove("hidden");
}
function hideBookingForm(){
document.getElementById("bookingForm").classList.add("hidden");
}

// ---------- SAVE BOOKING ----------
// ---------- EDIT BOOKING ----------
async function editBooking(id){

const res = await fetch("http://localhost:5000/bookings");
const bookings = await res.json();

const booking = bookings.find(b => b._id === id);
if(!booking) return;

showBookingForm();

document.getElementById("bookingUser").value = booking.user;
document.getElementById("bookingVehicle").value = booking.vehicle;
document.getElementById("startDate").value = booking.start;
document.getElementById("endDate").value = booking.end;
document.getElementById("bookingStatus").value = booking.status;

const btn = document.getElementById("saveBookingBtn");
btn.innerText = "Update Booking";

btn.onclick = async function(){

const updatedBooking = {
user:document.getElementById("bookingUser").value,
vehicle:document.getElementById("bookingVehicle").value,
start:document.getElementById("startDate").value,
end:document.getElementById("endDate").value,
status:document.getElementById("bookingStatus").value
};

await fetch("http://localhost:5000/bookings/"+id,{
method:"PUT",
headers:{ "Content-Type":"application/json" },
body:JSON.stringify(updatedBooking)
});

alert("Booking updated");

hideBookingForm();
loadBookings();

btn.innerText="Save Booking";
btn.onclick=saveBooking;

};

}
// ---------- LOAD BOOKINGS ----------
async function loadBookings(){

const res=await fetch("http://localhost:5000/bookings");
const bookings=await res.json();

const table=document.getElementById("bookingsTable");
if(!table) return;

table.innerHTML=`
<tr>
<th>User</th>
<th>Vehicle</th>
<th>Start</th>
<th>End</th>
<th>Status</th>
<th>Actions</th>
</tr>
`;

bookings.forEach(b=>{
table.innerHTML+=`
<tr>
<td>${b.user}</td>
<td>${b.vehicle}</td>
<td>${b.start}</td>
<td>${b.end}</td>
<td>${b.status}</td>
<td>
<button onclick="editBooking('${b._id}')">Edit</button>
<button onclick="deleteBooking('${b._id}')">Delete</button>
</td>
</tr>
`;
});
}


// ---------- FEEDBACK ----------
function showFeedbackForm(){
document.getElementById("feedbackForm").classList.remove("hidden");
}
function hideFeedbackForm(){
document.getElementById("feedbackForm").classList.add("hidden");
}

// ---------- SAVE FEEDBACK ----------
// ---------- EDIT FEEDBACK ----------
async function editFeedback(id){

const res = await fetch("http://localhost:5000/feedback");
const feedback = await res.json();

const fb = feedback.find(f => f._id === id);
if(!fb) return;

showFeedbackForm();

document.getElementById("feedbackUser").value = fb.user;
document.getElementById("feedbackVehicle").value = fb.vehicle;
document.getElementById("feedbackRating").value = fb.rating;
document.getElementById("feedbackText").value = fb.review;

const btn = document.getElementById("saveFeedbackBtn");
btn.innerText = "Update Feedback";

btn.onclick = async function(){

const updatedFeedback = {
user:document.getElementById("feedbackUser").value,
vehicle:document.getElementById("feedbackVehicle").value,
rating:document.getElementById("feedbackRating").value,
review:document.getElementById("feedbackText").value
};

await fetch("http://localhost:5000/feedback/"+id,{
method:"PUT",
headers:{ "Content-Type":"application/json" },
body:JSON.stringify(updatedFeedback)
});

alert("Feedback updated");

hideFeedbackForm();
loadFeedback();

btn.innerText="Save Feedback";
btn.onclick=saveFeedback;

};

}
// ---------- LOAD FEEDBACK ----------
async function loadFeedback(){

const res=await fetch("http://localhost:5000/feedback");
const feedback=await res.json();

const table=document.getElementById("feedbackTable");
if(!table) return;

table.innerHTML=`
<tr>
<th>User</th>
<th>Vehicle</th>
<th>Rating</th>
<th>Review</th>
<th>Actions</th>
</tr>
`;

feedback.forEach(f=>{
table.innerHTML+=`
<tr>
<td>${f.user}</td>
<td>${f.vehicle}</td>
<td>${f.rating}</td>
<td>${f.review}</td>
<td>
<button onclick="editFeedback('${f._id}')">Edit</button>
<button onclick="deleteFeedback('${f._id}')">Delete</button>
</td>
</tr>
`;
});
}


// ---------- PAGE LOAD ----------
window.onload=function(){
loadOwners();
loadVehicles();
loadBookings();
loadFeedback();
};
document.addEventListener("change", async function(e){

if(e.target.id==="bookingVehicle"){

const vehicleName=e.target.value;

const res=await fetch("http://localhost:5000/vehicles");
const vehicles=await res.json();

const vehicle=vehicles.find(v=>v.model===vehicleName);

if(vehicle){

document.getElementById("rentPrice").value=vehicle.price;

}

}

});

// ---------- DELETE VEHICLE ----------
async function deleteVehicle(id){

await fetch("http://localhost:5000/vehicles/"+id,{
method:"DELETE"
});

alert("Vehicle deleted");

loadVehicles();

}


// ---------- DELETE OWNER ----------
async function deleteOwner(id){

await fetch("http://localhost:5000/owners/"+id,{
method:"DELETE"
});

alert("Owner deleted");

loadOwners();

}


// ---------- DELETE BOOKING ----------
async function deleteBooking(id){

await fetch("http://localhost:5000/bookings/"+id,{
method:"DELETE"
});

alert("Booking deleted");

loadBookings();

}


// ---------- DELETE FEEDBACK ----------
async function deleteFeedback(id){

await fetch("http://localhost:5000/feedback/"+id,{
method:"DELETE"
});

alert("Feedback deleted");

loadFeedback();

}
};
