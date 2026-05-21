package org.baseClass;

import java.io.File;
import java.io.IOException;
import java.time.Duration;
import java.util.Set;

import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.firefox.FirefoxDriver;
import org.openqa.selenium.interactions.Actions;
import org.openqa.selenium.support.ui.Select;

import com.google.common.io.Files;

public class HelperClass {
	
	public static WebDriver driver;
	public static Actions a;
	public static TakesScreenshot ts;
	public static JavascriptExecutor js;
	public static Select s;
	
	public static void chromeBrowserConfiguration() {
		driver = new ChromeDriver();
	}
	
	public static void firefoxBrowserConfiguration() {
		driver = new FirefoxDriver();
	}
	
	public static void launchUrl(String url) {
		driver.get(url);
	}
	
	public static void maximizeWindow() {
		driver.manage().window().maximize();
	}
	
	public static void title() {
		String title = driver.getTitle();
		System.out.println(title);
		}
	
	public static void currentUrl() {
		String currentUrl = driver.getCurrentUrl();
		System.out.println(currentUrl);
	}
	
	public static void closeBrowser() {
		driver.close();
	}
	
	public static void fillTextBox(WebElement element,String values) {
		element.sendKeys(values);
	}
	
	public static void buttonClick(WebElement element) {
		element.click();
	}
	
	public static void implicitlyWait(long times) {
		driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(times));
	}

	public static void moveToElement(WebElement element) {
		
		a=new Actions(driver);
		a.moveToElement(element).perform();
	}
	
	public static void screenShot(String location) throws IOException {
		ts=(TakesScreenshot)driver;
		File source=ts.getScreenshotAs(OutputType.FILE);
		File destination= new File(location);
		Files.copy(source,destination);
	}
	
	public static void frame(WebElement element) {
		driver.switchTo().frame(element);
		
	}
	
	public static void dragAndDrop(WebElement source,WebElement destination) {
		a= new Actions(driver);
		a.dragAndDrop(source, destination);
	}
	
	public static void windowHandling() {
		String parentId = driver.getWindowHandle();
		Set<String> allId=driver.getWindowHandles();
		
		for(String eachId : allId) {
			if(parentId.equals(eachId)) {
				driver.switchTo().window(eachId);
				
			}
		}
	}	
			public static void javaScriptExecutor(String command,WebElement element) {
				js =(JavascriptExecutor)driver;
				js.executeScript(command, element);
			}
		
			public static void dropDown(WebElement element,String text) {
				
				s=new Select(element);
				s.selectByVisibleText(text);
			}
			
			
				
			
			
	}



