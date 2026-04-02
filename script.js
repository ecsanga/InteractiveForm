(() => {
    const form = document.getElementById("registrationForm");
    const fields = {
        name: {
            input: document.getElementById("name"),
            group: document.getElementById("nameGroup"),
            error: document.getElementById("nameError"),
            validate(value) {
                if (!value.trim()) return "Full name is required";
                if (value.trim().length < 2) return "Name must be at least 2 characters";
                if (!/^[a-zA-Z\s'-]+$/.test(value.trim())) return "Name can only contain letters, spaces, hyphens, and apostrophes";
                return "";
            },
        },
        email: {
            input: document.getElementById("email"),
            group: document.getElementById("emailGroup"),
            error: document.getElementById("emailError"),
            validate(value) {
                if (!value.trim()) return "Email address is required";
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value.trim())) return "Please enter a valid email address";
                return "";
            },
        },
        phone: {
            input: document.getElementById("phone"),
            group: document.getElementById("phoneGroup"),
            error: document.getElementById("phoneError"),
            validate(value) {
                if (!value.trim()) return "Phone number is required";
                const digits = value.replace(/\D/g, "");
                if (digits.length < 10) return "Phone number must have at least 10 digits";
                if (digits.length > 15) return "Phone number is too long";
                return "";
            },
        },
        password: {
            input: document.getElementById("password"),
            group: document.getElementById("passwordGroup"),
            error: document.getElementById("passwordError"),
            validate(value) {
                if (!value) return "Password is required";
                if (value.length < 8) return "Password must be at least 8 characters";
                if (!/[A-Z]/.test(value)) return "Password must contain at least one uppercase letter";
                if (!/[a-z]/.test(value)) return "Password must contain at least one lowercase letter";
                if (!/[0-9]/.test(value)) return "Password must contain at least one number";
                if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(value)) return "Password must contain at least one special character";
                return "";
            },
        },
    };

    const strengthFill = document.getElementById("strengthFill");
    const strengthText = document.getElementById("strengthText");
    const passwordStrength = document.getElementById("passwordStrength");
    const requirements = {
        length: document.getElementById("req-length"),
        upper: document.getElementById("req-upper"),
        lower: document.getElementById("req-lower"),
        number: document.getElementById("req-number"),
        special: document.getElementById("req-special"),
    };

    const togglePassword = document.getElementById("togglePassword");
    const passwordInput = fields.password.input;
    const eyeOpen = togglePassword.querySelector(".eye-open");
    const eyeClosed = togglePassword.querySelector(".eye-closed");

    togglePassword.addEventListener("click", () => {
        const isPassword = passwordInput.type === "password";
        passwordInput.type = isPassword ? "text" : "password";
        eyeOpen.style.display = isPassword ? "none" : "block";
        eyeClosed.style.display = isPassword ? "block" : "none";
    });

    function setFieldState(field, message) {
        if (message) {
            field.group.classList.add("invalid");
            field.group.classList.remove("valid");
            field.error.textContent = message;
            field.error.classList.add("visible");
        } else if (field.input.value.trim()) {
            field.group.classList.remove("invalid");
            field.group.classList.add("valid");
            field.error.textContent = "";
            field.error.classList.remove("visible");
        } else {
            field.group.classList.remove("invalid", "valid");
            field.error.textContent = "";
            field.error.classList.remove("visible");
        }
    }

    function getPasswordStrength(password) {
        let score = 0;
        if (password.length >= 8) score++;
        if (password.length >= 12) score++;
        if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) score++;

        if (score <= 1) return { level: "weak", text: "Weak" };
        if (score <= 2) return { level: "fair", text: "Fair" };
        if (score <= 3) return { level: "good", text: "Good" };
        return { level: "strong", text: "Strong" };
    }

    function updatePasswordStrength() {
        const value = passwordInput.value;
        if (!value) {
            passwordStrength.classList.remove("visible");
            strengthFill.className = "strength-fill";
            strengthText.className = "strength-text";
            strengthText.textContent = "";
            Object.values(requirements).forEach((el) => el.classList.remove("met"));
            return;
        }

        passwordStrength.classList.add("visible");
        const { level, text } = getPasswordStrength(value);
        strengthFill.className = "strength-fill " + level;
        strengthText.className = "strength-text " + level;
        strengthText.textContent = text;

        requirements.length.classList.toggle("met", value.length >= 8);
        requirements.upper.classList.toggle("met", /[A-Z]/.test(value));
        requirements.lower.classList.toggle("met", /[a-z]/.test(value));
        requirements.number.classList.toggle("met", /[0-9]/.test(value));
        requirements.special.classList.toggle("met", /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(value));
    }

    // Focus and blur events for UX
    Object.entries(fields).forEach(([key, field]) => {
        field.input.addEventListener("focus", () => {
            field.group.classList.remove("invalid");
            field.error.classList.remove("visible");
            field.input.parentElement.style.transition = "transform 0.15s ease";
        });

        field.input.addEventListener("blur", () => {
            const message = field.validate(field.input.value);
            if (field.input.value.trim()) {
                setFieldState(field, message);
            }
        });

        // Real-time validation on input
        field.input.addEventListener("input", () => {
            if (key === "password") {
                updatePasswordStrength();
            }
            // Clear error state as user types, re-validate on blur
            if (field.group.classList.contains("invalid")) {
                const message = field.validate(field.input.value);
                setFieldState(field, message);
            }
        });
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        let isValid = true;
        const formData = {};

        Object.entries(fields).forEach(([key, field]) => {
            const value = field.input.value;
            const message = field.validate(value);
            setFieldState(field, message);
            if (message) isValid = false;
            formData[key] = value.trim();
        });

        if (!isValid) {
            const firstInvalid = Object.values(fields).find((f) => f.group.classList.contains("invalid"));
            if (firstInvalid) firstInvalid.input.focus();
            return;
        }

        const submitBtn = document.getElementById("submitBtn");
        submitBtn.classList.add("loading");
        submitBtn.disabled = true;

        setTimeout(() => {
            submitBtn.classList.remove("loading");
            submitBtn.disabled = false;

            const successOverlay = document.getElementById("successOverlay");
            successOverlay.classList.add("visible");
        }, 1500);
    });

    document.getElementById("resetBtn").addEventListener("click", () => {
        form.reset();
        document.getElementById("successOverlay").classList.remove("visible");
        Object.values(fields).forEach((field) => {
            field.group.classList.remove("valid", "invalid");
            field.error.textContent = "";
            field.error.classList.remove("visible");
        });
        passwordStrength.classList.remove("visible");
        strengthFill.className = "strength-fill";
        strengthText.className = "strength-text";
        strengthText.textContent = "";
        Object.values(requirements).forEach((el) => el.classList.remove("met"));
        passwordInput.type = "password";
        eyeOpen.style.display = "block";
        eyeClosed.style.display = "none";
    });
})();
