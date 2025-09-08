document.addEventListener('DOMContentLoaded', () => {
    const stateEl = document.getElementById('state');
    const cityEl = document.getElementById('city');
    const collegeEl = document.getElementById('college');

    const cityOptions = {
        "Maharashtra": ["Mumbai", "Pune", "Nagpur"],
        "Karnataka": ["Bangalore", "Mysore", "Mangalore"],
        "Delhi": ["New Delhi"],
        "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai"],
        "Uttar Pradesh": ["Lucknow", "Kanpur", "Agra"],
        "West Bengal": ["Kolkata", "Howrah", "Darjeeling"],
        "Gujarat": ["Ahmedabad", "Surat", "Vadodara"],
        "Rajasthan": ["Jaipur", "Udaipur", "Jodhpur"],
        "Punjab": ["Amritsar", "Ludhiana", "Patiala"],
        "Haryana": ["Gurgaon", "Faridabad", "Ambala"],
        "Assam": ["Guwahati", "Silchar", "Dibrugarh"]
    };

    const collegeOptions = {
        "Mumbai": ["Mumbai College A", "Mumbai College B"],
        "Pune": ["Pune College A", "Pune College B"],
        "Nagpur": ["Nagpur College A"],
        "Bangalore": ["Bangalore College A", "Bangalore College B"],
        "Mysore": ["Mysore College A"],
        "Mangalore": ["Mangalore College A"],
        "New Delhi": ["Delhi College A", "Delhi College B"],
        "Chennai": ["Chennai College A"],
        "Coimbatore": ["Coimbatore College A"],
        "Madurai": ["Madurai College A"],
        "Lucknow": ["Lucknow College A"],
        "Kanpur": ["Kanpur College A"],
        "Agra": ["Agra College A"],
        "Kolkata": ["Kolkata College A"],
        "Howrah": ["Howrah College A"],
        "Darjeeling": ["Darjeeling College A"],
        "Ahmedabad": ["Ahmedabad College A"],
        "Surat": ["Surat College A"],
        "Vadodara": ["Vadodara College A"],
        "Jaipur": ["Jaipur College A"],
        "Udaipur": ["Udaipur College A"],
        "Jodhpur": ["Jodhpur College A"],
        "Amritsar": ["Amritsar College A"],
        "Ludhiana": ["Ludhiana College A"],
        "Patiala": ["Patiala College A"],
        "Gurgaon": ["Gurgaon College A"],
        "Faridabad": ["Faridabad College A"],
        "Ambala": ["Ambala College A"],
        "Guwahati": ["Guwahati College A"],
        "Silchar": ["Silchar College A"],
        "Dibrugarh": ["Dibrugarh College A"]
    };

    stateEl.addEventListener('change', () => {
        const state = stateEl.value;
        cityEl.innerHTML = '<option value="">Select City</option>';
        collegeEl.innerHTML = '<option value="">Select College</option>';

        if (cityOptions[state]) {
            cityOptions[state].forEach(city => {
                const option = document.createElement('option');
                option.value = city;
                option.textContent = city;
                cityEl.appendChild(option);
            });
        }
    });

    cityEl.addEventListener('change', () => {
        const city = cityEl.value;
        collegeEl.innerHTML = '<option value="">Select College</option>';

        if (collegeOptions[city]) {
            collegeOptions[city].forEach(college => {
                const option = document.createElement('option');
                option.value = college;
                option.textContent = college;
                collegeEl.appendChild(option);
            });
        }
    });

    document.getElementById('register-form').addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = {
            fullname: document.getElementById('fullname').value,
            mobile: document.getElementById('mobile').value,
            dob: document.getElementById('dob').value,
            state: document.getElementById('state').value,
            city: document.getElementById('city').value,
            college: document.getElementById('college').value,
            batch: document.getElementById('batch').value,
            email: document.getElementById('email').value,
            password: document.getElementById('password').value
        };

        localStorage.setItem('hernextUser', JSON.stringify(formData));
        alert('Registered successfully! Please login now.');
        window.location.href = 'login.html';
    });
});
