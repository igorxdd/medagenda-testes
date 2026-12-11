import java.io.File;
import java.awt.image.BufferedImage;
import javax.imageio.ImageIO;
import javax.swing.SwingUtilities;
import org.apache.jmeter.util.JMeterUtils;
import org.apache.jmeter.save.SaveService;
import org.apache.jmeter.gui.GuiPackage;
import org.apache.jmeter.gui.MainFrame;
import org.apache.jmeter.gui.tree.JMeterTreeModel;
import org.apache.jmeter.gui.tree.JMeterTreeListener;
import org.apache.jmeter.gui.action.ActionRouter;

/** Exporta os componentes Swing reais do JMeter com o JMX carregado; não simula uma janela do Windows. */
public class CapturarArvoreJMeter {
 public static void main(String[] args) throws Exception {
  JMeterUtils.setJMeterHome(new File(args[0]).getAbsolutePath());
  JMeterUtils.loadJMeterProperties(new File(args[0],"bin/jmeter.properties").getAbsolutePath());
  JMeterUtils.setProperty("language","en");JMeterUtils.initLocale();
  SaveService.loadProperties();
  SwingUtilities.invokeAndWait(()->{
   try {
    JMeterTreeModel model=new JMeterTreeModel();
    JMeterTreeListener listener=new JMeterTreeListener(model);
    listener.setActionHandler(ActionRouter.getInstance());
    GuiPackage.initInstance(listener,model);
    MainFrame frame=new MainFrame(model,listener);
    GuiPackage.getInstance().setMainFrame(frame);
    GuiPackage.getInstance().addSubTree(SaveService.loadTree(new File(args[1])));
    GuiPackage.getInstance().setTestPlanFile(new File(args[1]).getAbsolutePath());
    if(args.length>3 && args[3].equals("stress")) {
      frame.getTree().expandRow(0);frame.getTree().expandRow(1);
    } else {
      for(int i=0;i<frame.getTree().getRowCount();i++)frame.getTree().expandRow(i);
    }
    frame.setSize(1450,1050);frame.addNotify();frame.validate();
    frame.getTree().setSelectionRow(1);
    var element=listener.getCurrentNode().getTestElement();
    var panel=GuiPackage.getInstance().getGui(element);panel.configure(element);
    frame.setMainPanel((javax.swing.JComponent)panel);frame.validate();
    var content=frame.getContentPane();
    BufferedImage img=new BufferedImage(content.getWidth(),content.getHeight(),BufferedImage.TYPE_INT_RGB);
    var g=img.createGraphics();content.printAll(g);g.dispose();
    ImageIO.write(img,"png",new File(args[2].replace(".png","-interface.png")));
    var tree=frame.getTree();var pref=tree.getPreferredSize();
    tree.setSize(Math.max(550,pref.width+20),pref.height+12);tree.validate();
    BufferedImage treeImage=new BufferedImage(tree.getWidth(),tree.getHeight(),BufferedImage.TYPE_INT_RGB);
    var tg=treeImage.createGraphics();tg.setColor(java.awt.Color.WHITE);tg.fillRect(0,0,tree.getWidth(),tree.getHeight());tree.printAll(tg);tg.dispose();
    ImageIO.write(treeImage,"png",new File(args[2]));frame.dispose();
    System.out.println("Exportação Swing concluída: "+args[2]);
   }catch(Exception e){throw new RuntimeException(e);}
  });
  System.exit(0);
 }
}
