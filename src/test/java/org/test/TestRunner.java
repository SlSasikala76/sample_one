package org.test;

import org.junit.runner.RunWith;


import io.cucumber.junit.Cucumber;
import io.cucumber.junit.CucumberOptions;

@RunWith(Cucumber.class)
@CucumberOptions(features="C:\\Users\\USER\\eclipse-workspace\\Sample_cucumber1\\src\\test\\resources\\",
                  glue = "org.stepdefition",
                  monochrome = true,
                  dryRun=false,
                  plugin = {"html:HTML_Report","junit:Junit_Report//junit.xml","json:Json_Report//jsonReport.json"})

public class TestRunner {

}
