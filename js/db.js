/* ============================================================
   LAFDA CODE — DATABASE FILE
   ✏️  This is your only database. Add projects here.

   HOW TO ADD A PROJECT:
   1. Open admin.html → fill the form → click Generate & Copy
   2. Paste the object inside DB.python or DB.web below
   3. Save. Done — project appears on the site automatically.
   ============================================================ */

const DB = {

  // ── SITE CONFIG ─────────────────────────────────────────
  // ✏️ Edit your personal details here
  site: {
    name: "Lafda Code",
    tagline: "Learn Programming by Building Real Projects.",
    github: "coming_soon.html",
    youtube: "coming_soon.html",
    instagram: "coming_soon.html",
    email: "lafda.code@gmail.com",
  },

  // ── PYTHON PROJECTS ──────────────────────────────────────
  // ✏️ Paste Python project objects here ↓
  python: [    {
      slug: "calculator-in-python",
      title: "Calculator in Python",
      description: "Build a simple Calculator in Python that performs basic arithmetic operations like addition, subtraction, multiplication, and division. A perfect beginner-friendly Python project.",
      longDescription: "Build a simple Calculator in Python that performs basic arithmetic operations like addition, subtraction, multiplication, and division. A perfect beginner-friendly Python project.",
      category: "python",
      difficulty: "Beginner",
      estimatedTime: "",
      tags: [],
      requiredSkills: [],
      features: [],
      github: "",
      download: "",
      youtube: "",
      demo: "",
      banner: "q2.png",
      code: {
        type: "python",
        files: {
          "main.py": `print("welcome to calculator")

print("................")
print("1: for add")
print("2: for minus")
print("3: for multiply")
print("4: for divide")
print("................")

cal=int(int(input("enter number")))

a=int(input("enter number"))
b=int(input("enter number"))

if cal==1:
    print(f"Result: The sum of {a}and {b} is {a+b}")
elif cal==2:
    print(f"Result: The subraction of {a} and {b} is {a-b}")
elif cal==3:
    print(f"Reasult: The multiply of {a} and {b} is {a*b}")
elif cal==4:
    print(f"Result: The divide of {a} from {b} is {a/b}")
else:
    print("please enter number (1 or 2 or 3 or 4)")`,

        },
      },
    },
    {
      slug: "otp-generator-using-python",
      title: "OTP Generator Using Python",
      description: "A simple Python project that generates a secure random One-Time Password (OTP) of a specified length using letters and numbers.",
      longDescription: "A simple Python project that generates a secure random One-Time Password (OTP) of a specified length using letters and numbers.",
      category: "python",
      difficulty: "Beginner",
      estimatedTime: "",
      tags: [],
      requiredSkills: [],
      features: [],
      github: "",
      download: "",
      youtube: "",
      demo: "",
      banner: "q2.png",
      code: {
        type: "python",
        files: {
          "main.py": `import random
def num():
    otp=random.randint(1000,9999)

    print("\\n")
    print("+" + "-" * 38 + "+")
    print("|         YOUR OTP IS            |")
    print("+" + "-" * 38 + "+")
    print(f"|            {otp}              |")
    print("+" + "-" * 38 + "+")

    print("\\n  Do not share this OTP with anyone.")
    print("=" * 40)
num()`,
        },
      },
    },
    {
      slug: "to-do-list",
      title: "To-Do-List",
      description: "A simple command-line To-Do List application built with Python that helps users organize and manage daily, bucket, and holiday tasks. Users can add, view, and prioritize important tasks through an easy-to-use menu-driven interface.",
      longDescription: "A simple command-line To-Do List application built with Python that helps users organize and manage daily, bucket, and holiday tasks. Users can add, view, and prioritize important tasks through an easy-to-use menu-driven interface.",
      category: "python",
      difficulty: "Intermediate",
      estimatedTime: "",
      tags: [],
      requiredSkills: [],
      features: [],
      github: "",
      download: "",
      youtube: "",
      demo: "",
      banner: "q2.png",
      code: {
        type: "python",
        files: {
          "main.py": `def task_menu(name, task_list, important_list):

    while True:
        print(" _________________________")
        print("|",f"{    name    }","    |")
        print("|_________________________|")
        print("|1. Add task              |")
        print("|_________________________|")
        print("|2. See tasks             |")
        print("|_________________________|")
        print("|3. Add important task    |")
        print("|_________________________|")
        print("|4. See important tasks   |")
        print("|_________________________|")
        print("|5. Back                  |")
        print("|_________________________|")

        choice = input("Enter option: ")

        if choice == "1":
            task = input("Enter task: ")
            task_list.append(task)

        elif choice == "2":
            if task_list:
                print("\\nTasks:")
                for task in task_list:
                    print("-", task)
            else:
                print("No tasks found.")

        elif choice == "3":
            task = input("Enter important task: ")
            important_list.append(task)

        elif choice == "4":
            if important_list:
                print("\\nImportant Tasks:")
                for task in important_list:
                    print("-", task)
            else:
                print("No important tasks found.")

        elif choice == "5":
            break

        else:
            print("Invalid option")


def to_do_list():

    bucket_tasks = []
    bucket_important = []

    daily_tasks = []
    daily_important = []

    holiday_tasks = []
    holiday_important = []

    while True:
        print(" _____________________________")
        print("|*-*-*-*- TO  DO LIST -*-*-*-*|")
        print("|_____________________________|")
        print("|1. Bucket List               |")
        print("|_____________________________|")
        print("|2. Daily List                |")
        print("|_____________________________|")
        print("|3. Holiday List              |")
        print("|_____________________________|")
        print("|4. Exit                      |")
        print("|_____________________________|")

        choice = input("Enter choice: ")

        if choice == "1":
            task_menu("    Bucket List    ",bucket_tasks,bucket_important)

        elif choice == "2":
            task_menu(
                "    Daily List     ",
                daily_tasks,
                daily_important
            )

        elif choice == "3":
            task_menu(
                "   Holiday List    ",
                holiday_tasks,
                holiday_important
            )

        elif choice == "4":
            print("Goodbye!")
            break

        else:
            print("Invalid choice")


to_do_list()`,
        },
      },
    },
    {
      slug: "password-generator-using-python",
      title: "Password Generator Using Python",
      description: "A simple Python application that generates strong, random, and secure passwords with customizable lengths using letters, numbers, and special characters.",
      longDescription: "A simple Python application that generates strong, random, and secure passwords with customizable lengths using letters, numbers, and special characters.",
      category: "python",
      difficulty: "Beginner",
      estimatedTime: "",
      tags: [],
      requiredSkills: [],
      features: [],
      github: "",
      download: "",
      youtube: "",
      demo: "",
      banner: "assets/projects/password-generator-using-python/banner.png",
      code: {
        type: "python",
        files: {
          "main.py": `import random
import string

def password():
    a=string.ascii_letters
    b=string.punctuation
    c=string.digits
    
    p=a+b+c
    list=[]
    for i in range(1,9):
        gen=random.choice(p)
        list.append(gen)
    result=''.join(list)
    print("\\n")
    print("+" + "-" * 38 + "+")
    print("|         YOUR GENERATED PASSWORD           |")
    print("+" + "-" * 38 + "+")
    print(f"|            {result}              |")
    print("+" + "-" * 38 + "+")

password()`,
        },
      },
    },
    {
      slug: "number-guessing-game-using-python",
      title: "Number Guessing Game Using Python",
      description: "A simple Python command-line number guessing game where players try to guess a randomly generated number within three attempts. The game provides instant feedback and announces whether the player wins or loses.",
      longDescription: "A simple Python command-line number guessing game where players try to guess a randomly generated number within three attempts. The game provides instant feedback and announces whether the player wins or loses.",
      category: "python",
      difficulty: "Beginner",
      estimatedTime: "",
      tags: [],
      requiredSkills: [],
      features: [],
      github: "",
      download: "",
      youtube: "",
      demo: "",
      banner: "assets/projects/number-guessing-game-using-python/banner.png",
      code: {
        type: "python",
        files: {
          "main.py": `import random
class game:
    def __init__(self):
        print("//Welcome to number guess game//")
        num=random.randint(1,10)
        q=1
        chances=3
        print("Three attempts left")
        while chances>0 :
            a=int(input("enter number"))
            if a==num:
                print(f"you guess the number in {q} attempt")
              
                print("+" + "-" * 38 + "+")
                print("|         YOU WON THE GAME            |")
                print("+" + "-" * 38 + "+")
                break

            
            else:
                chances-=1
                print(f"{chances} attempts left")
                q+=1
        else:
            print("you lose the game ZERO attempts left")
      

                    
q1=game()
            `,
        },
      },
    },
    {
      slug: "qr-code-generator-using-python",
      title: "QR Code Generator Using Python",
      description: "A simple Python application that generates QR codes from text, URLs, or other data and saves them as image files.",
      longDescription: "A simple Python application that generates QR codes from text, URLs, or other data and saves them as image files.",
      category: "python",
      difficulty: "Intermediate",
      estimatedTime: "",
      tags: [],
      requiredSkills: [],
      features: [],
      github: "",
      download: "",
      youtube: "",
      demo: "",
      banner: "q2.png",
      code: {
        type: "python",
        files: {
          "main.py": `import qrcode

a=input("enter your url")

i=qrcode.make(a)

i.save("new.html")

print("qr code genrate")`,
        },
      },
    },


  ],

  // ── WEB PROJECTS ─────────────────────────────────────────
  // ✏️ Paste Web project objects here ↓
  web: [

  ],

};

// ── HELPERS (do not edit) ────────────────────────────────
function getAllProjects() {
  return [...DB.python, ...DB.web];
}

function getProjectBySlug(slug) {
  return getAllProjects().find(p => p.slug === slug) || null;
}