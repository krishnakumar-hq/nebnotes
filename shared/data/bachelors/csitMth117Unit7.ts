import { BachelorCourseResource } from '../../types/bachelors';

const UPDATED_AT = '2026-12-28T00:00:00.000Z';

export const MTH117_UNIT7_RESOURCES: BachelorCourseResource[] = [
  {
    "id": "csit-2079-mth117-u7-notes",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 1,
    "courseId": "csit-2079-mth117",
    "unitId": "csit-2079-mth117-u7",
    "unitNumber": 7,
    "resourceType": "notes",
    "title": "Unit 7 — Ordinary Differential Equations: Complete Notes",
    "summary": "Notes on differential equations, initial and boundary value problems, second-order linear equations, homogeneous first-order equations, and first-order linear equations.",
    "status": "published",
    "author": "NEB Notes Nepal Editorial Team",
    "updatedAt": "2026-12-28T00:00:00.000Z",
    "content": "## Ordinary Differential Equations\n\n### 1. Differential equations\n\nA **differential equation** is an equation involving an unknown function and one or more of its derivatives. An ordinary differential equation (ODE) contains derivatives with respect to a single independent variable.\n\nThe **order** of an ODE is the order of the highest derivative appearing in it. For example,\n\n$$\ny''+3y'+2y=0\n$$\n\nis a second-order ODE.\n\nThe **degree** is the power of the highest-order derivative after the equation has been expressed as a polynomial in derivatives, provided the equation is polynomial in those derivatives.\n\nA solution is a function that satisfies the differential equation on an interval. A general solution contains arbitrary constants; applying enough independent conditions may determine those constants and give a particular solution.\n\n### 2. Initial value and boundary value problems\n\nAn **initial value problem (IVP)** consists of a differential equation together with values of the unknown function and, when needed, its derivatives at one fixed value of the independent variable. For a second-order equation, typical initial data are\n\n$$\ny(x_0)=y_0,\\qquad y'(x_0)=y_1.\n$$\n\nA **boundary value problem (BVP)** specifies conditions at two or more values of the independent variable, such as\n\n$$\ny(a)=\\alpha,\\qquad y(b)=\\beta.\n$$\n\nThe conditions are used to determine the arbitrary constants in the general solution.\n\n### 3. Second-order linear homogeneous ODEs with constant coefficients\n\nA second-order linear homogeneous ODE with constant coefficients has the form\n\n$$\nay''+by'+cy=0,\\qquad a\\neq0.\n$$\n\nAssume a trial solution of the form\n\n$$\ny=e^{mx}.\n$$\n\nThen\n\n$$\ny'=me^{mx},\\qquad y''=m^2e^{mx}.\n$$\n\nSubstitution gives\n\n$$\n(am^2+bm+c)e^{mx}=0.\n$$\n\nSince $e^{mx}\\neq0$, the **auxiliary equation** is\n\n$$\nam^2+bm+c=0.\n$$\n\nThe form of the general solution depends on the roots.\n\n#### 3.1 Two distinct real roots\n\nIf the roots are $m_1$ and $m_2$, where $m_1\\neq m_2$, then\n\n$$\ny=C_1e^{m_1x}+C_2e^{m_2x}.\n$$\n\n#### 3.2 Repeated real root\n\nIf the auxiliary equation has a repeated root $m$, then\n\n$$\ny=(C_1+C_2x)e^{mx}.\n$$\n\n#### 3.3 Complex conjugate roots\n\nIf the roots are $m=\\alpha\\pm i\\beta$, where $\\beta\\neq0$, then the real-valued general solution is\n\n$$\ny=e^{\\alpha x}(C_1\\cos\\beta x+C_2\\sin\\beta x).\n$$\n\nThe constants are found by substituting the given initial or boundary conditions into the solution and its derivatives.\n\n### 4. Second-order linear equations with a constant forcing term\n\nAn equation such as\n\n$$\ny''+ay'+b=0\n$$\n\ncontains a constant forcing term and is not the same as the homogeneous equation $y''+ay'+by=0$. It can be reduced to a first-order equation by putting\n\n$$\nv=y'.\n$$\n\nThen $v'=y''$, so the equation becomes\n\n$$\nv'+av=-b.\n$$\n\nSolve for $v$, then integrate once to obtain $y$. This distinction is important: do not insert a factor of $y$ into a constant term unless it is part of the stated equation.\n\n### 5. Homogeneous first-order equations\n\nA first-order differential equation is homogeneous in the relevant form when its right-hand side can be written as a function of the ratio $y/x$:\n\n$$\n\\frac{dy}{dx}=F\\left(\\frac{y}{x}\\right).\n$$\n\nUse the substitution\n\n$$\ny=vx.\n$$\n\nDifferentiating,\n\n$$\n\\frac{dy}{dx}=v+x\\frac{dv}{dx}.\n$$\n\nSubstitute this expression into the original equation. The resulting equation is usually separable in $v$ and $x$. After integration, replace $v$ by $y/x$.\n\n### 6. First-order linear differential equations\n\nThe standard first-order linear form is\n\n$$\n\\frac{dy}{dx}+P(x)y=Q(x).\n$$\n\nAn integrating factor is\n\n$$\n\\mathrm{I.F.}=e^{\\int P(x)\\,dx}.\n$$\n\nMultiplying the equation by the integrating factor gives\n\n$$\n\\frac{d}{dx}\\left[y\\,e^{\\int P(x)\\,dx}\\right]\n=Q(x)e^{\\int P(x)\\,dx}.\n$$\n\nIntegrating,\n\n$$\ny\\,e^{\\int P(x)\\,dx}\n=\\int Q(x)e^{\\int P(x)\\,dx}\\,dx+C.\n$$\n\nThe constant $C$ is determined by any supplied initial condition. The interval must remain within the domain of the coefficients and functions, such as $x>0$ when $\\ln x$ occurs."
  },
  {
    "id": "csit-2079-mth117-u7-assignments",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 1,
    "courseId": "csit-2079-mth117",
    "unitId": "csit-2079-mth117-u7",
    "unitNumber": 7,
    "resourceType": "assignments",
    "title": "Unit 7 — Primary Questions & Solutions",
    "summary": "11 primary Unit 7 questions with concise complete solutions.",
    "status": "published",
    "author": "NEB Notes Nepal Editorial Team",
    "updatedAt": "2026-12-28T00:00:00.000Z",
    "content": "",
    "questions": [
      {
        "question": "Solve $y''+2y'+y=0$, given $y(0)=1$ and $y(1)=0$.",
        "answer": "$$\nm^2+2m+1=0\n\\quad\\Longrightarrow\\quad (m+1)^2=0\n\\quad\\Longrightarrow\\quad m=-1\n$$\n$$\ny=(C_1+C_2x)e^{-x}\n$$\n$$\ny(0)=1\\Longrightarrow C_1=1,\\qquad\ny(1)=0\\Longrightarrow C_2=-1\n$$\n$$\n\\boxed{y=(1-x)e^{-x}}\n$$"
      },
      {
        "question": "Solve $y''+y'-6y=0$, given $y(0)=1$ and $y'(0)=0$.",
        "answer": "$$\nm^2+m-6=0\n\\quad\\Longrightarrow\\quad (m+3)(m-2)=0\n$$\n$$\ny=C_1e^{2x}+C_2e^{-3x}\n$$\n$$\nC_1+C_2=1,\\qquad 2C_1-3C_2=0\n$$\n$$\nC_1=\\frac35,\\qquad C_2=\\frac25\n$$\n$$\n\\boxed{y=\\frac35e^{2x}+\\frac25e^{-3x}}\n$$"
      },
      {
        "question": "Show that every member of the family $y=\\frac{1+ce^t}{1-ce^t}$ is a solution of $y'=\\frac12(y^2-1)$.",
        "answer": "$$\ny=\\frac{1+ce^t}{1-ce^t},\\qquad 1-ce^t\\neq0\n$$\n$$\ny'=\\frac{ce^t(1-ce^t)+(1+ce^t)ce^t}{(1-ce^t)^2}\n=\\frac{2ce^t}{(1-ce^t)^2}\n$$\n$$\ny^2-1\n=\\frac{(1+ce^t)^2-(1-ce^t)^2}{(1-ce^t)^2}\n=\\frac{4ce^t}{(1-ce^t)^2}\n$$\n$$\n\\frac12(y^2-1)=\\frac{2ce^t}{(1-ce^t)^2}=y'\n$$"
      },
      {
        "question": "Find the solution of $y''+6y'+9=0$, given $y(0)=2$ and $y'(0)=1$.",
        "answer": "$$\nv=y',\\qquad v'+6v=-9\n$$\n$$\ne^{6x}v=-\\frac32e^{6x}+C\n\\quad\\Longrightarrow\\quad v=-\\frac32+Ce^{-6x}\n$$\n$$\ny=-\\frac32x-\\frac{C}{6}e^{-6x}+D\n$$\n$$\ny'(0)=1\\Longrightarrow C=\\frac52,\\qquad\ny(0)=2\\Longrightarrow D=\\frac{29}{12}\n$$\n$$\n\\boxed{y=\\frac{29}{12}-\\frac{5}{12}e^{-6x}-\\frac32x}\n$$"
      },
      {
        "question": "Define an initial value problem. Find the solution of $x^2y'+xy=1$, given $y(1)=2$, $x>0$.",
        "answer": "An **initial value problem** is a differential equation together with a specified value of the unknown function (and, when required, its derivatives) at a particular independent-variable value.\n$$\ny'+\\frac1x y=\\frac1{x^2},\\qquad\n\\mathrm{I.F.}=e^{\\int\\frac1x\\,dx}=x\\quad(x>0)\n$$\n$$\n\\frac{d}{dx}(xy)=\\frac1x\n\\quad\\Longrightarrow\\quad xy=\\ln x+C\n$$\n$$\ny(1)=2\\Longrightarrow C=2\n$$\n$$\n\\boxed{y=\\frac{\\ln x+2}{x},\\qquad x>0}\n$$"
      },
      {
        "question": "Find the solution of $y''+4y'+4=0$.",
        "answer": "$$\nv=y',\\qquad v'+4v=-4\n$$\n$$\ne^{4x}v=-e^{4x}+C\n\\quad\\Longrightarrow\\quad v=-1+Ce^{-4x}\n$$\n$$\ny=-x-\\frac{C}{4}e^{-4x}+D\n$$\n$$\n\\boxed{y=C_1+C_2e^{-4x}-x}\n$$"
      },
      {
        "question": "Solve $y''+y'=0$, given $y(0)=5$ and $y(4)=3$.",
        "answer": "$$\nm^2+m=0\n\\quad\\Longrightarrow\\quad m(m+1)=0\n$$\n$$\ny=C_1+C_2e^{-x}\n$$\n$$\nC_1+C_2=5,\\qquad C_1+C_2e^{-4}=3\n$$\n$$\nC_2=\\frac{2}{1-e^{-4}},\\qquad\nC_1=5-\\frac{2}{1-e^{-4}}\n$$\n$$\n\\boxed{y=5+\\frac{2(e^{-x}-1)}{1-e^{-4}}}\n$$"
      },
      {
        "question": "Solve the homogeneous differential equation $2xy\\frac{dy}{dx}=x^2+y^2$.",
        "answer": "$$\ny=vx,\\qquad \\frac{dy}{dx}=v+x\\frac{dv}{dx}\n$$\n$$\n2v\\left(v+x\\frac{dv}{dx}\\right)=1+v^2\n\\quad\\Longrightarrow\\quad\n\\frac{2v}{1-v^2}\\,dv=\\frac{dx}{x}\n$$\n$$\n-\\ln|1-v^2|=\\ln|x|+C\n\\quad\\Longrightarrow\\quad 1-v^2=\\frac{C}{x}\n$$\n$$\n\\boxed{x^2-y^2=Cx}\n$$"
      },
      {
        "question": "Solve the homogeneous differential equation $\\frac{dy}{dx}=\\frac{y}{x}+\\tan\\frac{y}{x}$.",
        "answer": "$$\ny=vx,\\qquad \\frac{dy}{dx}=v+x\\frac{dv}{dx}\n$$\n$$\nv+x\\frac{dv}{dx}=v+\\tan v\n\\quad\\Longrightarrow\\quad\n\\cot v\\,dv=\\frac{dx}{x}\n$$\n$$\n\\ln|\\sin v|=\\ln|x|+C\n\\quad\\Longrightarrow\\quad \\sin v=Cx\n$$\n$$\n\\boxed{\\sin\\left(\\frac{y}{x}\\right)=Cx}\n$$"
      },
      {
        "question": "Solve the linear differential equation $\\sin x\\frac{dy}{dx}+y\\cos x=x\\sin x$.",
        "answer": "$$\ny'+y\\cot x=x,\\qquad \\mathrm{I.F.}=e^{\\int\\cot x\\,dx}=\\sin x\n$$\n$$\n\\frac{d}{dx}(y\\sin x)=x\\sin x\n$$\n$$\ny\\sin x=-x\\cos x+\\sin x+C\n$$\n$$\n\\boxed{y=1-x\\cot x+C\\csc x}\n$$"
      },
      {
        "question": "Solve $x^2y'+2xy=\\ln x$, given $y(1)=2$, $x>0$.",
        "answer": "$$\ny'+\\frac2x y=\\frac{\\ln x}{x^2},\n\\qquad \\mathrm{I.F.}=e^{\\int\\frac2x\\,dx}=x^2\n$$\n$$\n\\frac{d}{dx}(x^2y)=\\ln x\n\\quad\\Longrightarrow\\quad x^2y=x\\ln x-x+C\n$$\n$$\ny(1)=2\\Longrightarrow C=3\n$$\n$$\n\\boxed{y=\\frac{x\\ln x-x+3}{x^2},\\qquad x>0}\n$$"
      }
    ]
  },
  {
    "id": "csit-2079-mth117-u7-solved",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 1,
    "courseId": "csit-2079-mth117",
    "unitId": "csit-2079-mth117-u7",
    "unitNumber": 7,
    "resourceType": "solved_questions",
    "title": "Unit 7 — Additional Questions & Solutions",
    "summary": "2 additional Unit 7 practice questions with complete solutions.",
    "status": "published",
    "author": "NEB Notes Nepal Editorial Team",
    "updatedAt": "2026-12-28T00:00:00.000Z",
    "content": "",
    "questions": [
      {
        "question": "Solve the separable initial value problem $\\frac{dy}{dx}=xy$, given $y(0)=2$.",
        "answer": "$$\n\\frac1y\\,dy=x\\,dx\n\\quad\\Longrightarrow\\quad\n\\ln|y|=\\frac{x^2}{2}+C\n$$\n$$\ny=Ce^{x^2/2},\\qquad y(0)=2\\Longrightarrow C=2\n$$\n$$\n\\boxed{y=2e^{x^2/2}}\n$$"
      },
      {
        "question": "Solve $y''-5y'+6y=0$, given $y(0)=1$ and $y'(0)=0$.",
        "answer": "$$\nm^2-5m+6=0\n\\quad\\Longrightarrow\\quad (m-2)(m-3)=0\n$$\n$$\ny=C_1e^{2x}+C_2e^{3x}\n$$\n$$\nC_1+C_2=1,\\qquad 2C_1+3C_2=0\n$$\n$$\nC_1=3,\\qquad C_2=-2\n$$\n$$\n\\boxed{y=3e^{2x}-2e^{3x}}\n$$"
      }
    ]
  },
  {
    "id": "csit-2079-mth117-u7-mcqs",
    "programmeId": "csit",
    "curriculumProfileId": "csit-2079-grading",
    "semesterNumber": 1,
    "courseId": "csit-2079-mth117",
    "unitId": "csit-2079-mth117-u7",
    "unitNumber": 7,
    "resourceType": "mcqs",
    "title": "Unit 7 — Practice MCQs with Answers",
    "summary": "12 multiple-choice questions covering the Unit 7 differential-equation methods and solution forms.",
    "status": "published",
    "author": "NEB Notes Nepal Editorial Team",
    "updatedAt": "2026-12-28T00:00:00.000Z",
    "content": "",
    "questions": [
      {
        "question": "The order of the differential equation $y''+3y'+2y=0$ is:",
        "options": [
          "First order",
          "Second order",
          "Third order",
          "Fourth order"
        ],
        "correctIndex": 1,
        "answer": "The highest derivative is $y''$, so the equation is second order."
      },
      {
        "question": "The degree of $y''+3y'+2y=0$ is:",
        "options": [
          "0",
          "1",
          "2",
          "3"
        ],
        "correctIndex": 1,
        "answer": "The highest derivative $y''$ has power 1."
      },
      {
        "question": "Which condition is typical of a second-order initial value problem?",
        "options": [
          "$y(a)$ and $y(b)$",
          "$y(x_0)$ and $y'(x_0)$",
          "Only $y'(x_0)$",
          "Only the value of $x_0$"
        ],
        "correctIndex": 1,
        "answer": "A second-order IVP normally specifies the function and its first derivative at the same initial point."
      },
      {
        "question": "The auxiliary equation for $y''-5y'+6y=0$ is:",
        "options": [
          "$m^2+5m+6=0$",
          "$m^2-5m+6=0$",
          "$m^2-5m-6=0$",
          "$m-5+6=0$"
        ],
        "correctIndex": 1,
        "answer": "Substituting $y=e^{mx}$ gives $m^2-5m+6=0$."
      },
      {
        "question": "If the auxiliary equation has two distinct real roots $m_1$ and $m_2$, the general solution is:",
        "options": [
          "$(C_1+C_2x)e^{mx}$",
          "$C_1e^{m_1x}+C_2e^{m_2x}$",
          "$e^{mx}(C_1cos x+C_2sin x)$",
          "$C_1+C_2x$"
        ],
        "correctIndex": 1,
        "answer": "Two distinct real roots produce two independent exponential solutions."
      },
      {
        "question": "For a repeated real root $m$, the general solution is:",
        "options": [
          "$C_1e^{mx}+C_2e^{-mx}$",
          "$(C_1+C_2x)e^{mx}$",
          "$C_1cos mx+C_2sin mx$",
          "$C_1+C_2e^{mx}$"
        ],
        "correctIndex": 1,
        "answer": "A repeated root requires the independent solutions $e^{mx}$ and $xe^{mx}$."
      },
      {
        "question": "For complex roots $m=\\alpha\\pm i\\beta$, the real general solution is:",
        "options": [
          "$e^{\\alpha x}(C_1\\cos\\beta x+C_2\\sin\\beta x)$",
          "$C_1e^{\\alpha x}+C_2e^{\\beta x}$",
          "$(C_1+C_2x)e^{\\alpha x}$",
          "$C_1\\cosh x+C_2\\sinh x$"
        ],
        "correctIndex": 0,
        "answer": "A complex conjugate pair gives the exponential-trigonometric real solution."
      },
      {
        "question": "A first-order linear differential equation is written as:",
        "options": [
          "$y''+Py'+Qy=0$",
          "$y'+P(x)y=Q(x)$",
          "$y'=F(x/y)$ only",
          "$y^2+P(x)=0$"
        ],
        "correctIndex": 1,
        "answer": "The standard first-order linear form is $y'+P(x)y=Q(x)$."
      },
      {
        "question": "The integrating factor for $y'+3y=e^x$ is:",
        "options": [
          "$e^x$",
          "$e^{3x}$",
          "$3e^x$",
          "$e^{-3x}$"
        ],
        "correctIndex": 1,
        "answer": "$e^{\\int 3\\,dx}=e^{3x}$."
      },
      {
        "question": "For a homogeneous first-order equation in $y/x$, the standard substitution is:",
        "options": [
          "$y=v+x$",
          "$y=vx$",
          "$x=vy^2$",
          "$y=v/x$"
        ],
        "correctIndex": 1,
        "answer": "The substitution $y=vx$ changes the ratio $y/x$ into $v$."
      },
      {
        "question": "If $y=vx$, then $dy/dx$ equals:",
        "options": [
          "$v$",
          "$x\\,dv/dx$",
          "$v+x\\,dv/dx$",
          "$xv$"
        ],
        "correctIndex": 2,
        "answer": "Differentiating $y=vx$ using the product rule gives $dy/dx=v+x\\,dv/dx$."
      },
      {
        "question": "To solve $y''+6y'+9=0$ as written, the substitution that reduces its order is:",
        "options": [
          "$v=y$",
          "$v=y'$",
          "$v=x'$",
          "$v=y''$"
        ],
        "correctIndex": 1,
        "answer": "Putting $v=y'$ gives $v'+6v=-9$, a first-order linear equation."
      }
    ]
  }
];
