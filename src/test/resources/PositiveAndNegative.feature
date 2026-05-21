Feature: Facebook account Login functionality

Scenario Outline: To login vaild and invalid crendentails

Given To open chrome application

When To launch facebook url

And To fill valid and invalid "<emailDatas>" on email textbox

And To fill vaild and invalid"<passwordDatas>" on password textbox

And To tap the login button

Then To close the entire browser

Examples:
|emailDatas     |passwordDatas|
|sasi@gmail.com |asd@123      |
|Meena@gamil.com|ghj@123      |
|sita@gmail.com |asdf@678     |