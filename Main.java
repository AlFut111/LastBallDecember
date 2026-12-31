package ru.december.lastball;
import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebView;
import android.view.View;

public class Main extends Activity {
    private WebView book;
    public void onCreate(Bundle state) {
        super.onCreate(state);
        if (android.os.Build.VERSION.SDK_INT >= 28) {
            android.view.WindowManager.LayoutParams p = getWindow().getAttributes();
            p.layoutInDisplayCutoutMode = 1;
            getWindow().setAttributes(p);
        }
        book = new WebView(this);
        book.getSettings().setJavaScriptEnabled(true);
        book.getSettings().setDomStorageEnabled(true);
        book.getSettings().setAllowFileAccess(false);
        book.setWebChromeClient(new android.webkit.WebChromeClient());
        setContentView(book);
        book.loadUrl("file:///android_asset/index.html");
    }
    public void onWindowFocusChanged(boolean focus){
        super.onWindowFocusChanged(focus);
        if(focus) getWindow().getDecorView().setSystemUiVisibility(5894);
    }
    public void onBackPressed(){
        book.evaluateJavascript("if(veil.innerHTML){closePop()}else if (document.body.classList.contains('full')) {expand(false)} else {settings()}",null);
    }
    public void onPause(){book.evaluateJavascript("music.pause()", null);super.onPause();}
}
