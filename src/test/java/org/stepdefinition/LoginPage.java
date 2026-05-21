package org.stepdefinition;

import org.baseClass.HelperClass;
import org.openqa.selenium.WebElement;
import org.pom.FacebookPojo;

import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;

public class LoginPage extends HelperClass {
	@Given("To configure the chrome browser")
	public void to_configure_the_chrome_browser() {
		
		chromeBrowserConfiguration();
		maximizeWindow();
			   
	}

	@When("To launch the facebook web application")
	public void to_launch_the_facebook_web_application() {
		
	    launchUrl("https://www.facebook.com/");
	}

	@When("To fill the username on email textbox")
	public void to_fill_the_username_on_email_textbox() {
		
		FacebookPojo f= new FacebookPojo();
		WebElement emailTxtbox = f.getEmailTxtbox();
		fillTextBox(emailTxtbox, "sasi@gmail.com");
	    	}

	@When("To fill the password on password textbox")
	public void to_fill_the_password_on_password_textbox() {
		
		FacebookPojo f= new FacebookPojo();
		WebElement passTxtBox = f.getPassTxtbox();
		fillTextBox(passTxtBox,"123456");
		
	   
	}

	@When("To click login button")
	public void to_click_login_button() {
		
		FacebookPojo f= new FacebookPojo();
		WebElement loginButton = f.getLoginButton();
		buttonClick(loginButton);
		
		
	   
	}

	@Then("To close the facebook application")
	public void to_close_the_facebook_application() {
		
		//closeBrowser();
		
	    	}

}
