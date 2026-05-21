package org.stepdefinition;

import org.baseClass.HelperClass;
import org.openqa.selenium.WebElement;
import org.pom.FacebookPojo;

import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;

public class LoginPositiveNegative extends HelperClass {
	
	@Given("To open chrome application")
	public void to_open_chrome_application() {
		
		chromeBrowserConfiguration();
		maximizeWindow();
	    title();
	}

	@When("To launch facebook url")
	public void to_launch_facebook_url() {
		
		 launchUrl("https://www.facebook.com/");
		 currentUrl();
	   
	}

	@When("To fill valid and invalid {string} on email textbox")
	public void to_fill_valid_and_invalid_on_email_textbox(String email) {
		
		FacebookPojo f= new FacebookPojo();
		WebElement emailTxtbox = f.getEmailTxtbox();
		fillTextBox(emailTxtbox, email);
	    	}

	@When("To fill vaild and invalid{string} on password textbox")
	public void to_fill_vaild_and_invalid_on_password_textbox(String pass) {
		
		FacebookPojo f= new FacebookPojo();
		WebElement passTxtBox = f.getPassTxtbox();
		fillTextBox(passTxtBox,pass);
	   
	}

	@When("To tap the login button")
	public void to_tap_the_login_button() {
		
		FacebookPojo f= new FacebookPojo();
		WebElement loginButton = f.getLoginButton();
		buttonClick(loginButton);
	   	}

	@Then("To close the entire browser")
	public void to_close_the_entire_browser() {
		
		closeBrowser();
	    	}

	

	
	

}
