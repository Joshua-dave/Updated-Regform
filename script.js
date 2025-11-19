$(document).ready(function () {

    // ----------------------------
    // Helper Validation Functions
    // ----------------------------

    function markField(input, errorBox, message) {
        if (message) {
            $(input).removeClass("valid").addClass("invalid");
            $(errorBox).text(message);
        } else {
            $(input).removeClass("invalid").addClass("valid");
            $(errorBox).text("");
        }
    }

    // ----------------------------
    // Name (letters only)
    // ----------------------------
    $("#fullname").on("keyup blur", function () {
        let value = $(this).val().trim();
        let pattern = /^[A-Za-z\s]+$/;

        if (value === "") {
            markField(this, "#nameError", "Name is required.");
        } else if (!pattern.test(value)) {
            markField(this, "#nameError", "Name must contain letters only.");
        } else {
            markField(this, "#nameError", "");
        }
    });

    // ----------------------------
    // Contact (must be 11 digits starting with 09)
    // ----------------------------
    $("#contact").on("keyup blur", function () {
        let value = $(this).val();
        let pattern = /^09\d{9}$/;

        // prevent non-numbers
        value = value.replace(/[^0-9]/g, "");
        $(this).val(value);

        if (value === "") {
            markField(this, "#contactError", "Contact number is required.");
        } else if (!pattern.test(value)) {
            markField(this, "#contactError", "Must be 11 digits, ex: 09123456789.");
        } else {
            markField(this, "#contactError", "");
        }
    });

    // ----------------------------
    // Student ID (auto add dash → 21-01639)
    // ----------------------------
    $("#studentID").on("keyup blur", function () {
        let value = $(this).val().replace(/[^0-9]/g, "");

        // apply 21-xxxxx format
        if (value.length > 2) {
            value = value.slice(0, 2) + "-" + value.slice(2);
        }

        $(this).val(value);

        let pattern = /^\d{2}-\d{5}$/;

        if (value === "") {
            markField(this, "#studentIDError", "Student ID is required.");
        } else if (!pattern.test(value)) {
            markField(this, "#studentIDError", "Format must be 21-01639.");
        } else {
            markField(this, "#studentIDError", "");
        }
    });

    // ----------------------------
    // Email
    // ----------------------------
    $("#email").on("keyup blur", function () {
        let value = $(this).val().trim();
        let pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

        if (value === "") {
            markField(this, "#emailError", "Email is required.");
        } else if (!pattern.test(value)) {
            markField(this, "#emailError", "Enter a valid email.");
        } else {
            markField(this, "#emailError", "");
        }
    });

    // ----------------------------
    // Address
    // ----------------------------
    $("#address").on("keyup blur", function () {
        let value = $(this).val().trim();
        if (value === "") {
            markField(this, "#addressError", "Address is required.");
        } else {
            markField(this, "#addressError", "");
        }
    });

    // ----------------------------
    // Gender, Course, Year
    // ----------------------------
    $("#gender, #course, #yearLevel").on("blur", function () {
        let id = $(this).attr("id");
        let errorId = "#" + id + "Error";

        if ($(this).val() === "") {
            markField(this, errorId, "Please select a value.");
        } else {
            markField(this, errorId, "");
        }
    });

    // ----------------------------
    // Password
    // ----------------------------
    $("#password").on("keyup blur", function () {
        let value = $(this).val();
        if (value === "") {
            markField(this, "#passwordError", "Password is required.");
        } else if (value.length < 6) {
            markField(this, "#passwordError", "Minimum of 6 characters.");
        } else {
            markField(this, "#passwordError", "");
        }
    });

    // ----------------------------
    // Confirm Password
    // ----------------------------
    $("#confirmPassword").on("keyup blur", function () {
        let value = $(this).val();
        let pass = $("#password").val();

        if (value === "") {
            markField(this, "#confirmPasswordError", "Confirm your password.");
        } else if (value !== pass) {
            markField(this, "#confirmPasswordError", "Passwords do not match.");
        } else {
            markField(this, "#confirmPasswordError", "");
        }
    });

    // ----------------------------
    // Show Password Toggle
    // ----------------------------
    $("#showPassword").change(function () {
        let type = this.checked ? "text" : "password";
        $("#password, #confirmPassword").attr("type", type);
    });

    // ----------------------------
    // Final Submit
    // ----------------------------
    $("#regForm").submit(function (event) {
        event.preventDefault();

        // Simulate blur on all fields to activate validation
        $("input, textarea, select").blur();

        // If there is ANY invalid field, block submit
        if ($(".invalid").length > 0) {
            $("#successMessage").text("").hide();
            return;
        }

        // Success message
        $("#successMessage")
            .text("🎓 Registration Successful! Welcome!")
            .show();

        $("#regForm")[0].reset();
        $("input, textarea, select").removeClass("valid invalid");

        setTimeout(() => $("#successMessage").fadeOut(), 4000);
    });
});