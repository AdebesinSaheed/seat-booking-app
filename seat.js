

/*const rows = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't'];

let html= "";
let counter = 1;

rows.forEach(function(row) {
    html += `<div class="label">${row}</div>`;

    for(let i=0; i<3; i++) {
        html += `<div id="${row + counter}">${counter}</div>`;
        counter++;
    }
    counter = counter + 12;
});
document.getElementById('left').innerHTML = html;

html= "";
counter = 1;
rows.forEach(function(row){

    counter = counter + 12;
    for(let i=0; i<3; i++) {
     html += `<div id="${row + counter}">${counter}</div>`;
     counter++;
   }
    html += `<div class="label">${row}</div>`;
});
document.getElementById('right').innerHTML = html;

html = "";
counter = 1;

rows.forEach(function(row){

    counter += 3;
    for(let i=0; i < 9; i++) {
        html += `<div id="${row + counter}">${counter}</div>`;
        counter++;
    }
    counter += 3;
});
document.getElementById('middle').innerHTML = html; */

// The reserved seat objects

var reservedSeats = {
    record1: {
        seat: "b19",
        owner: {
            fname: "Ade",
            lname: "Yemi"
        }
    },
    record2: {
        seat: "b20",
        owner: {
            fname: "Mike",
            lname: "Kamil"
        }
    },
    record3: {
        seat: "b21",
        owner: {
            fname: "Murray",
            lname: "Tam"
        }
    },
    record4: {
        seat: "b22",
        owner: {
            fname: "Ayesha",
            lname: "Fuller"
        }
    },
};

function makeRows(sectionLength, rowLength, placement) {
    const rows = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't'];

    let html = "";
    let counter = 1;

    rows.forEach((row) => {

        switch (placement) {
            case "left": html += `<div class="label">${row}</div>`; break;
            case "right": counter = counter + (rowLength - sectionLength); break;
            default: counter = counter + ((rowLength - sectionLength) / 2); break;
        }

        //loop here
        for (let i = 0; i < sectionLength; i++) {
            html += `<div class = "seat" div id="${row + counter}" >${counter}</div>`;
            counter++;
        }

        switch (placement) {
            case "left": counter = counter + (rowLength - sectionLength); break;
            case "right": html += `<div class="label">${row}</div>`; break;
            default: counter = counter + ((rowLength - sectionLength) / 2); break;
        }
    });
    document.getElementById(placement).innerHTML = html;

}
makeRows(3, 15, "left");
makeRows(3, 15, "right");
makeRows(9, 15, "middle");

(function(){
    'use strict';

    let selectedSeats = [];
    const seats = document.querySelectorAll('.seat');

    for (const key in reservedSeats) {

    if (reservedSeats.hasOwnProperty(key)) {

        const obj = reservedSeats[key].seat;
    //console.log(obj.seat);
    const seatElement = document.getElementById(obj);
    if (seatElement) {
        seatElement.classList.add('reserved');
        seatElement.textContent = "R"

        const originalNumber = seatElement.textContent;

        seatElement.addEventListener('mouseenter', function () {
            seatElement.textContent = "R";
        });
        seatElement.addEventListener('mouseleave', function () {
            seatElement.textContent = originalNumber;
        });
    }
    }  
}
    seats.forEach((seat) => { 
        seat.addEventListener('click', () => {
            seatSelectionProcess(seat.id)

        });
    });

    function seatSelectionProcess(thisSeat) {
        if(!document.getElementById(thisSeat).classList.contains('reserved')) {
        var index = selectedSeats.indexOf(thisSeat);
        //alert(index);

        if (index > -1) {
        selectedSeats.splice(index, 1);
        document.getElementById(thisSeat).className = "seat";
    }
        else {
        selectedSeats.push(thisSeat);
        document.getElementById(thisSeat).className = "s";
    }
        manageConfirmForm();
        console.log(selectedSeats);
        }
    }

    document.getElementById('reserve').addEventListener('click', (event) =>{
        document.getElementById('resform').style.display = "block";
        event.preventDefault();
    });
    document.getElementById('cancel').addEventListener('click', (event) =>{
        document.getElementById('resform').style.display = "none";
        event.preventDefault();
    });

    function manageConfirmForm() {
        if(selectedSeats.length > 0) {
            document.getElementById('confirmres').style.display = "block";

            if(selectedSeats.length === 1) {
         document.getElementById('selectedseats').innerHTML = `You have selected seat ${selectedSeats[0]}`;
            }
            else {
                let seatString = selectedSeats.toString();
                seatString = seatString.replace(/,/g, ", ");
                seatString = seatString.replace(/,(?=[^,]*$)/, ' and');
                document.getElementById('selectedseats').innerHTML = `You have selected seats ${seatString}`;
            }
            
        }
        else {
            document.getElementById('confirmres').style.display = "none";
            document.getElementById('selectedseats').innerHTML = 'You need to select some seats to reserve.<br><a href ="#" id="error">Close</a> this dialog box and pick at least one seat.'

            document.getElementById("error").addEventListener('click', () =>{
                document.getElementById('resform').style.display = "none";
            });
        }
    }
    manageConfirmForm();

        document.getElementById('confirmres').addEventListener('submit', (event) =>{
        event.preventDefault();
        processReservation();
    });

    function processReservation() {
        const hardCodeRecords = Object.keys(reservedSeats).length;
        const fname = document.getElementById('fname').value;
        const lname = document.getElementById('lname').value;
        let counter = 1;
        let nextRecord = "";

        selectedSeats.forEach((thisSeat) => {
            document.getElementById(thisSeat).className = "reserved";
            document.getElementById(thisSeat).innerHTML = "R";

            nextRecord = `record${hardCodeRecords + counter}`;
            reservedSeats[nextRecord] = {
                seat: thisSeat,
                owner: {
                    fname:fname,
                    lname:lname
                }
            }
            counter++;
        });
        document.getElementById('resform').style.display = 'none';
        selectedSeats = [];
        manageConfirmForm();

        console.log(reservedSeats);
    }
}());



