# 🧾 Reflection

## 🧠 What I Learned

Working on this project gave me a much clearer understanding of how a **full-stack system is actually structured beyond just writing code**.

The most important learning was implementing and maintaining a **hexagonal (clean) architecture**. Initially, it was not very intuitive to strictly separate:

* domain logic
* application/use-case layer
* infrastructure (DB, APIs)
* UI

But as the project progressed, I started seeing the benefit. For example, keeping business logic inside use-cases made it much easier to test and modify without touching controllers or frontend code.

I also gained hands-on experience with:

* **TypeScript in strict mode** — especially handling type errors like `implicit any`, type-only imports, and interface consistency
* **PostgreSQL integration** — setting up the database, mapping SQL rows to domain models, and debugging connection/authentication issues
* **API design** — structuring endpoints cleanly and keeping controllers lightweight
* **Frontend-backend interaction** — understanding how data flows across layers

---

## ⚡ Efficiency Gains Using AI

AI tools helped speed up development significantly, but in a very specific way.

They were most useful for:

* generating initial boilerplate (folder structure, interfaces)
* suggesting fixes for TypeScript errors
* helping debug configuration issues (Vite, Tailwind, imports)

However, I rarely used AI output directly without modification. Most of the time, I used it as a **starting point**, then adjusted the code to fit the architecture and requirements.

Overall, I would estimate:

* Development time reduced by ~40–50%
* Debugging became faster, especially for setup issues

---

## ⚠️ Challenges Faced

There were several non-trivial challenges during the project:

### 1. TypeScript Strict Mode

Strict typing caused multiple issues:

* `implicit any` errors
* incorrect imports (`type` vs normal imports)
* mismatched interfaces across layers

These required careful fixes and understanding of how TypeScript enforces contracts.

---

### 2. Frontend–Backend Integration

Connecting frontend to backend was not straightforward initially:

* incorrect API paths
* backend not running → fallback triggered
* CORS / connection errors

I had to debug using:

* browser console
* network tab
* PowerShell API calls

---

### 3. PostgreSQL Integration

Setting up the database involved:

* configuring connection (`pg` Pool)
* handling password authentication errors
* mapping snake_case (SQL) → camelCase (TypeScript)

This was one of the most practical parts of the project.

---

### 4. Test Failures

Tests initially failed because:

* they depended on real database data
* missing mocks caused instability

I fixed this by:

* isolating logic in use-cases
* avoiding direct DB dependency in tests

---

## 🔧 What I Would Improve

If I had more time, I would improve the system in the following ways:

* Persist **banking and pooling data in the database** instead of partial/mock handling
* Add **better UI/UX**, including charts and loading states
* Introduce **authentication and user roles**
* Improve **test coverage**, especially edge cases
* Add **environment-based configs** (dev/test/prod)

---

## 🔄 System Resilience (Key Design Decision)

One important decision I made was implementing a **fallback mechanism in the frontend**.

Instead of letting the UI fail when backend or database is unavailable:

* API calls are attempted first
* if they fail → mock data is used

This ensured:

* the application always remains usable
* development can continue even without backend
* UI never crashes due to API failures

Implementing this inside the **infrastructure layer (`RouteApi`)** was important, because it kept the UI and business logic clean.

This approach reflects real-world systems where **availability and fault tolerance are critical**.

---

## 🎯 Final Thoughts

This project was a good exercise in moving from “writing features” to **thinking in terms of systems**.

AI tools helped speed up development, but they were not sufficient on their own. Most of the important work involved:

* validating outputs
* debugging issues
* maintaining architecture boundaries

Overall, the final result is a **fully functional full-stack system** with:

* clean architecture
* real database integration
* proper frontend-backend communication
* resilience to failures

It reflects how real-world applications are structured and built.
