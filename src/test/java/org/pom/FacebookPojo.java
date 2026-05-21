package org.pom;

import org.baseClass.HelperClass;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.CacheLookup;
import org.openqa.selenium.support.FindAll;
import org.openqa.selenium.support.FindBy;
import org.openqa.selenium.support.FindBys;
import org.openqa.selenium.support.PageFactory;

public class FacebookPojo extends HelperClass {

public FacebookPojo() {
		
		PageFactory.initElements(driver, this);
	}
	
	//maintain locator
	
	@CacheLookup
	@FindBy(xpath="//input[@name='email']")
	private WebElement emailTxtbox;
	
	public WebElement getEmailTxtbox() {
		return emailTxtbox;
	}

	public WebElement getPassTxtbox() {
		return passTxtbox;
	}

	public WebElement getLoginButton() {
		return loginButton;
	}

	public WebElement getCreateNewAccout() {
		return createNewAccout;
	}

	@CacheLookup
	@FindBy(name = "pass")
	private WebElement passTxtbox;

	@CacheLookup
	@FindBys({         //And
		
		@FindBy(xpath="(//div[@role='none'])[1]"),
		@FindBy(xpath="//span[text()='Log in']")
		
	})
	
	private WebElement loginButton;
	
	@CacheLookup
	@FindAll({        //  or
		
		@FindBy(xpath="//span[text()='Create new account']"),
		@FindBy(xpath="(//div[@role='non'])[0]")
		
	})
	private WebElement createNewAccout;
	

	
	
}
