Feature: To create account in facebook

Scenario: To create valid facebook account

Given To launch chrome browser

When To open facebook application

And To click create new account button

And To fill firstname
|Sasi  |Siddhu  |Java   |India   |

And To fill surname
|TestNG  |Cucumber   |POM     |DataDriven   |
|Orange  |Yellow     |green   |pink         |
|Apple   |Banana     |Grapes  |kiwi         |

And to fill moblie number
|sasi   |9876543210   |
|sita   |8765432109   |
|meena  |7654321098   |

And To fill the password
|Gmail      |Nakuri     |Insta    |
|asd@123    |ijk@456    |zxc@678  |
|sai@122    |met@909    |iit@345  |
|cat@900    |org@667    |cad@771  |

And To click submit button

Then To close the page