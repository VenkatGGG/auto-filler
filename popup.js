document.addEventListener('DOMContentLoaded', () => {
  // Load saved settings
  chrome.storage.sync.get(
    ['firstName', 'lastName', 'email', 'phone', 'linkedin', 'portfolio'],
    (items) => {
      document.getElementById('firstName').value = items.firstName || '';
      document.getElementById('lastName').value = items.lastName || '';
      document.getElementById('email').value = items.email || '';
      document.getElementById('phone').value = items.phone || '';
      document.getElementById('linkedin').value = items.linkedin || '';
      document.getElementById('portfolio').value = items.portfolio || '';
    }
  );

  // Save settings
  document.getElementById('saveBtn').addEventListener('click', () => {
    const data = {
      firstName: document.getElementById('firstName').value,
      lastName: document.getElementById('lastName').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value,
      linkedin: document.getElementById('linkedin').value,
      portfolio: document.getElementById('portfolio').value,
    };

    chrome.storage.sync.set(data, () => {
      const status = document.getElementById('status');
      status.textContent = 'Options saved.';
      setTimeout(() => {
        status.textContent = '';
      }, 2000);
    });
  });

  // Trigger Fill
  document.getElementById('fillBtn').addEventListener('click', async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    // Inject content script logic directly or verify injection
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      function: fillFormOnPage
    });
  });
});

// This function is executed IN THE PAGE context
function fillFormOnPage() {
  chrome.storage.sync.get(
    ['firstName', 'lastName', 'email', 'phone', 'linkedin', 'portfolio'],
    (data) => {
      const inputs = document.querySelectorAll('input, textarea, select');
      
      const matchers = {
        firstName: ['first name', 'firstname', 'fname', 'given name'],
        lastName: ['last name', 'lastname', 'lname', 'surname', 'family name'],
        email: ['email', 'e-mail', 'mail'],
        phone: ['phone', 'mobile', 'cell', 'tel'],
        linkedin: ['linkedin', 'linked in'],
        portfolio: ['portfolio', 'website', 'github', 'url', 'link']
      };

      let filledCount = 0;

      inputs.forEach(input => {
        // Skip hidden or already filled fields (optional, but good UX to overwrite sometimes)
        if (input.type === 'hidden') return;

        const name = (input.name || '').toLowerCase();
        const id = (input.id || '').toLowerCase();
        const placeholder = (input.placeholder || '').toLowerCase();
        const label = input.labels?.[0]?.innerText?.toLowerCase() || '';
        
        // Helper to check match
        const isMatch = (keywords) => {
            return keywords.some(k => 
                name.includes(k) || 
                id.includes(k) || 
                placeholder.includes(k) || 
                label.includes(k)
            );
        };

        if (data.firstName && isMatch(matchers.firstName)) {
            input.value = data.firstName;
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
            filledCount++;
        } else if (data.lastName && isMatch(matchers.lastName)) {
            input.value = data.lastName;
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
            filledCount++;
        } else if (data.email && isMatch(matchers.email)) {
            input.value = data.email;
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
            filledCount++;
        } else if (data.phone && isMatch(matchers.phone)) {
            input.value = data.phone;
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
            filledCount++;
        } else if (data.linkedin && isMatch(matchers.linkedin)) {
            input.value = data.linkedin;
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
            filledCount++;
        } else if (data.portfolio && isMatch(matchers.portfolio)) {
            input.value = data.portfolio;
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
            filledCount++;
        }
      });

      console.log(`Auto Filler: Filled ${filledCount} fields.`);
      // Optional: alert user
      // alert(`Filled ${filledCount} fields!`);
    }
  );
}
