// js/app.js

// Unified Submit Complaint Function
async function submitComplaint(e) {
    e.preventDefault();

    const userPhone = localStorage.getItem('userPhone');
    const today = new Date();
    const dateStr = (today.getMonth() + 1) + '/' + today.getDate() + '/' + today.getFullYear();

    let dept = "";
    let prefix = "";
    let type = "";
    let desc = "";

    // 1. Logic to handle Municipality
    if (document.getElementById('muniForm')) {
        dept = "Municipality";
        prefix = "MUNI-";
        type = document.getElementById('muniIssue').value;
        desc = "Ward: " + document.getElementById('ward').value + " - " + document.getElementById('muniDesc').value;
    }
    // 2. Logic to handle LPG Gas
    else if (document.getElementById('lpgForm')) {
        dept = "LPG Gas";
        prefix = "LPG-";
        type = document.getElementById('lpgService').value;
        desc = "Consumer ID: " + document.getElementById('lpgId').value + " - " + document.getElementById('lpgDesc').value;
    }
    // 3. Logic to handle Electricity (Default)
    else {
        dept = "Electricity";
        prefix = "ELEC-";
        type = document.getElementById('type').value;
        desc = document.getElementById('desc').value;
    }

    // Generate unique Ticket ID matching your Firestore format
    const complaintId = prefix + Math.floor(1000 + Math.random() * 9000);

    try {
        // Add to Firestore using standard keys
        await db.collection("complaints").add({
            complaint_id: complaintId,
            user_phone: userPhone,
            department: dept,
            type: type,
            description: desc,
            status: "Received",
            date: dateStr,
            timestamp: firebase.firestore.FieldValue.serverTimestamp()
        });

        // This is the popup for all departments
        let msg = getTranslation('alert_complaint_reg').replace('{dept}', dept).replace('{id}', complaintId);
        alert(msg);
        window.location.href = 'dashboard.html';

    } catch (error) {
        console.error("Submission Error:", error);
        let err_msg = getTranslation('alert_fail_submit').replace('{error}', error.message);
        alert(err_msg);
    }
}

// Track Complaint Function
async function trackStatus() {
    const inputId = document.getElementById('trackInput').value;
    const resultDiv = document.getElementById('result');

    resultDiv.innerHTML = getTranslation('searching');

    const q = db.collection("complaints").where("complaint_id", "==", inputId);
    const querySnapshot = await q.get();

    if (querySnapshot.empty) {
        resultDiv.innerHTML = `<span class="text-danger fw-bold">${getTranslation('id_not_found')}</span>`;
    } else {
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            resultDiv.innerHTML = `
                <div class="alert alert-success mt-3 shadow-sm border-0" style="border-radius: 12px;">
                    <h5 class="fw-bold mb-2">${getTranslation(data.department.toLowerCase().replace(' ', '_')) || data.department} ${getTranslation('ticket')}</h5>
                    <hr>
                    <strong>${getTranslation('current_status')}:</strong> <span class="badge bg-primary">${data.status}</span> <br>
                    <strong>${getTranslation('submission_date')}:</strong> ${data.date} <br>
                    <strong>${getTranslation('issue_type')}:</strong> ${data.type} <br>
                    <strong>${getTranslation('details')}:</strong> ${data.description}
                </div>`;
        });
    }
}