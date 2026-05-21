$(document).ready(function() {var formatter = new CucumberHTML.DOMFormatter($('.cucumber-report'));formatter.uri("file:CreateAccount.feature");
formatter.feature({
  "name": "To create account in facebook",
  "description": "",
  "keyword": "Feature"
});
formatter.scenario({
  "name": "To create valid facebook account",
  "description": "",
  "keyword": "Scenario"
});
formatter.step({
  "name": "To launch chrome browser",
  "keyword": "Given "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "To open facebook application",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "To click create new account button",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "To fill firstname",
  "rows": [
    {
      "cells": [
        "Sasi",
        "Siddhu",
        "Java",
        "India"
      ]
    }
  ],
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "To fill surname",
  "rows": [
    {
      "cells": [
        "TestNG",
        "Cucumber",
        "POM",
        "DataDriven"
      ]
    },
    {
      "cells": [
        "Orange",
        "Yellow",
        "green",
        "pink"
      ]
    },
    {
      "cells": [
        "Apple",
        "Banana",
        "Grapes",
        "kiwi"
      ]
    }
  ],
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "to fill moblie number",
  "rows": [
    {
      "cells": [
        "sasi",
        "9876543210"
      ]
    },
    {
      "cells": [
        "sita",
        "8765432109"
      ]
    },
    {
      "cells": [
        "meena",
        "7654321098"
      ]
    }
  ],
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "To fill the password",
  "rows": [
    {
      "cells": [
        "Gmail",
        "Nakuri",
        "Insta"
      ]
    },
    {
      "cells": [
        "asd@123",
        "ijk@456",
        "zxc@678"
      ]
    },
    {
      "cells": [
        "sai@122",
        "met@909",
        "iit@345"
      ]
    },
    {
      "cells": [
        "cat@900",
        "org@667",
        "cad@771"
      ]
    }
  ],
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "To click submit button",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "To close the page",
  "keyword": "Then "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.uri("file:LoginPage.feature");
formatter.feature({
  "name": "Facebook loginn Functionality",
  "description": "",
  "keyword": "Feature"
});
formatter.scenario({
  "name": "To login facebook valid username and valid password",
  "description": "",
  "keyword": "Scenario"
});
formatter.step({
  "name": "To configure the chrome browser",
  "keyword": "Given "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "To launch the facebook web application",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "To fill the username on email textbox",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "To fill the password on password textbox",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "To click login button",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "To close the facebook application",
  "keyword": "Then "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.uri("file:PositiveAndNegative.feature");
formatter.feature({
  "name": "Facebook account Login functionality",
  "description": "",
  "keyword": "Feature"
});
formatter.scenarioOutline({
  "name": "To login vaild and invalid crendentails",
  "description": "",
  "keyword": "Scenario Outline"
});
formatter.step({
  "name": "To open chrome application",
  "keyword": "Given "
});
formatter.step({
  "name": "To launch facebook url",
  "keyword": "When "
});
formatter.step({
  "name": "To fill valid and invalid \"\u003cemailDatas\u003e\" on email textbox",
  "keyword": "And "
});
formatter.step({
  "name": "To fill vaild and invalid\"\u003cpasswordDatas\u003e\" on password textbox",
  "keyword": "And "
});
formatter.step({
  "name": "To tap the login button",
  "keyword": "And "
});
formatter.step({
  "name": "To close the entire browser",
  "keyword": "Then "
});
formatter.examples({
  "name": "",
  "description": "",
  "keyword": "Examples",
  "rows": [
    {
      "cells": [
        "emailDatas",
        "passwordDatas"
      ]
    },
    {
      "cells": [
        "sasi@gmail.com",
        "asd@123"
      ]
    },
    {
      "cells": [
        "Meena@gamil.com",
        "ghj@123"
      ]
    },
    {
      "cells": [
        "sita@gmail.com",
        "asdf@678"
      ]
    }
  ]
});
formatter.scenario({
  "name": "To login vaild and invalid crendentails",
  "description": "",
  "keyword": "Scenario Outline"
});
formatter.step({
  "name": "To open chrome application",
  "keyword": "Given "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "To launch facebook url",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "To fill valid and invalid \"sasi@gmail.com\" on email textbox",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "To fill vaild and invalid\"asd@123\" on password textbox",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "To tap the login button",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "To close the entire browser",
  "keyword": "Then "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.scenario({
  "name": "To login vaild and invalid crendentails",
  "description": "",
  "keyword": "Scenario Outline"
});
formatter.step({
  "name": "To open chrome application",
  "keyword": "Given "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "To launch facebook url",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "To fill valid and invalid \"Meena@gamil.com\" on email textbox",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "To fill vaild and invalid\"ghj@123\" on password textbox",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "To tap the login button",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "To close the entire browser",
  "keyword": "Then "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.scenario({
  "name": "To login vaild and invalid crendentails",
  "description": "",
  "keyword": "Scenario Outline"
});
formatter.step({
  "name": "To open chrome application",
  "keyword": "Given "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "To launch facebook url",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "To fill valid and invalid \"sita@gmail.com\" on email textbox",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "To fill vaild and invalid\"asdf@678\" on password textbox",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "To tap the login button",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "To close the entire browser",
  "keyword": "Then "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
});